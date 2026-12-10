// Authenticated MCP write tools for clays and clay bodies:
// create_clay, update_clay, and trash_clay.
// Plugged into account_write.ts so every write passes through the same
// permission checks, token write/delete rate limits, ADR 0025 confirmation
// gate, version history (saveVersion), activity log, and Trash soft-delete.
import * as z from 'zod';
import mongoose from 'mongoose';
import type { CallToolResult, InputRequiredResult, McpServer, ServerContext } from '@modelcontextprotocol/server';
import body from '../../../lib/body/index.js';
import type { BodyClass, FormingMethod, RecipeKind } from '../../../lib/body/index.js';
import type { RecordModel } from '../../lib/guest_limits.ts';
import { fieldChanges, registerPreview, type BaseRef, type Summary } from '../../lib/pending_changes.ts';
import { countTokenDelete, TOKEN_DELETES_PER_HOUR } from '../../lib/rate_limit.ts';
import {
  logActivityBy,
  moveToTrash,
  saveVersion,
  titleOf,
  TRASH_FULL,
  type TokenActor
} from '../../lib/record_history.ts';
import { revFilter, revOf, withBump } from '../../lib/record_rev.ts';
import type { Permission } from '../../lib/scopes.ts';
import { stopSharing } from '../../lib/share_links.ts';
import Clay from '../../models/clay.ts';
import { TRASH_DAYS } from '../../models/trash.ts';
import User from '../../models/user.ts';
import { guarded, ok, ToolProblem } from '../common.ts';
import { conflictText, staleProblem } from '../stale.ts';

const NEEDS = 'Needs an access token that can read and change your records.';
const ADDS = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false } as const;
const REPLACES = { readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: false } as const;

const CLAY_KINDS = body.RECIPE_TYPES.filter((t) => t.value !== 'glaze').map((t) => t.value) as [
  Exclude<RecipeKind, 'glaze'>,
  ...Array<Exclude<RecipeKind, 'glaze'>>
];
const BODY_CLASS_VALUES = body.BODY_CLASSES.map((c) => c.value) as [BodyClass, ...BodyClass[]];
const FORMING_VALUES = body.FORMING_METHODS.map((f) => f.value) as [FormingMethod, ...FormingMethod[]];

const idArg = z.string().min(1).max(40);
const revArg = z.number().int().min(0).optional();

const barArg = z.object({
  cone: z.string().max(16).optional(),
  atmosphere: z.string().max(24).optional(),
  date: z.string().max(24).optional(),
  mark: z.number().positive().optional(),
  dry: z.number().positive().optional(),
  fired: z.number().positive().optional(),
  firedWeight: z.number().positive().optional(),
  soakedWeight: z.number().positive().optional(),
  suspendedWeight: z.number().nonnegative().optional(),
  span: z.number().positive().optional(),
  bow: z.number().optional(),
  sag: z.number().optional(),
  firingId: z.string().max(40).optional(),
  notes: z.string().max(1000).optional()
});

const sheetArg = z
  .object({
    cone: z.string().max(16).optional(),
    dryingShrinkage: z.union([z.number(), z.string().max(20)]).optional(),
    firingShrinkage: z.union([z.number(), z.string().max(20)]).optional(),
    totalShrinkage: z.union([z.number(), z.string().max(20)]).optional(),
    absorption: z.union([z.number(), z.string().max(20)]).optional(),
    waterOfPlasticity: z.union([z.number(), z.string().max(20)]).optional(),
    density: z.union([z.number(), z.string().max(20)]).optional()
  })
  .optional();

export const createClayInput = z.object({
  name: z.string().trim().min(1).max(120).describe('Clay body or slip name (the only required field).'),
  kind: z.enum(CLAY_KINDS).optional(),
  bodyClass: z.enum(BODY_CLASS_VALUES).optional(),
  forming: z.enum(FORMING_VALUES).optional(),
  manufacturer: z.string().max(120).optional(),
  color: z.string().max(120).optional(),
  grog: z.string().max(120).optional(),
  highIronOrMn: z.boolean().optional(),
  sheet: sheetArg,
  bars: z.array(barArg).max(50).optional(),
  notes: z.string().max(5000).optional()
});

export const updateClayInput = z.object({
  id: idArg.describe('Clay id from list_clays.'),
  rev: revArg,
  name: z.string().trim().min(1).max(120).optional(),
  kind: z.enum(CLAY_KINDS).optional(),
  bodyClass: z.enum(BODY_CLASS_VALUES).optional(),
  forming: z.enum(FORMING_VALUES).optional(),
  manufacturer: z.string().max(120).optional(),
  color: z.string().max(120).optional(),
  grog: z.string().max(120).optional(),
  highIronOrMn: z.boolean().optional(),
  sheet: sheetArg,
  bars: z.array(barArg).max(50).optional().describe('Full list of test bars, replacing existing bars if given.'),
  appendBar: barArg.optional().describe('Append one new SHAB / boil-check test bar without replacing existing bars.'),
  notes: z.string().max(5000).optional()
});

export const trashClayInput = z.object({
  id: idArg.describe('Clay id from list_clays.'),
  rev: revArg
});

type CreateClayArgs = z.infer<typeof createClayInput>;
type UpdateClayArgs = z.infer<typeof updateClayInput>;
type TrashClayArgs = z.infer<typeof trashClayInput>;

export const CLAY_WRITE_TOOLS = ['create_clay', 'update_clay', 'trash_clay'] as const;
export type ClayWriteTool = (typeof CLAY_WRITE_TOOLS)[number];

interface ClayWorkDeps {
  userId: string;
  tokenId: string;
  actor: TokenActor;
  mayChange: (permission: Permission) => Promise<void>;
  needRoom: (Model: RecordModel, label: string) => Promise<void>;
}

const today = () => new Date().toISOString().slice(0, 10);
const named = (title: string) => ({ kind: 'clay', title, named: title ? 'yes' : 'no' });

registerPreview('mcp', 'create_clay', (given) => {
  const args = given as Partial<CreateClayArgs>;
  return fieldChanges(
    {
      name: args.name,
      kind: args.kind,
      bodyClass: args.bodyClass,
      manufacturer: args.manufacturer,
      notes: args.notes !== undefined ? [args.notes] : undefined
    },
    null
  );
});

registerPreview('mcp', 'update_clay', (given, current) => {
  const args = given as Partial<UpdateClayArgs>;
  return fieldChanges(
    {
      name: args.name,
      kind: args.kind,
      bodyClass: args.bodyClass,
      manufacturer: args.manufacturer,
      notes: args.notes !== undefined ? [args.notes] : undefined
    },
    current ?? {}
  );
});

export async function describeClayWrite(
  tool: ClayWriteTool,
  args: Record<string, unknown>,
  userId: string
): Promise<{ summary: Summary; base?: BaseRef } | null> {
  const text = (v: unknown) => (typeof v === 'string' ? v : '');
  if (tool === 'create_clay') {
    return { summary: { code: 'pending-create', params: named(text(args.name)) } };
  }
  const id = text(args.id);
  if (!mongoose.isObjectIdOrHexString(id)) return null;
  const found = (await Clay.findOne({ _id: id, ownedBy: userId }).lean()) as Record<string, unknown> | null;
  if (!found) return null;
  const title = titleOf(found) ?? '';
  if (tool === 'trash_clay') {
    return {
      summary: { code: 'pending-trash', params: named(title) },
      base: { kind: 'record', area: 'clays', id }
    };
  }
  const fields = Object.keys(args).filter((k) => !['id', 'rev'].includes(k) && args[k] !== undefined);
  return {
    summary: { code: 'pending-change', params: { ...named(title), fields: fields.join(', ') } },
    base: { kind: 'record', area: 'clays', id }
  };
}

export const clayWriteWork = ({ userId, tokenId, actor, mayChange, needRoom }: ClayWorkDeps) => ({
  create_clay: async (args: CreateClayArgs) => {
    await mayChange('clays:write');
    await needRoom(Clay as unknown as RecordModel, 'clay');
    const saved = await Clay.create({
      name: args.name,
      kind: args.kind ?? 'clay body',
      date: today(),
      ...(args.bodyClass && { bodyClass: args.bodyClass }),
      ...(args.forming && { forming: args.forming }),
      ...(args.manufacturer && { manufacturer: args.manufacturer }),
      ...(args.color && { color: args.color }),
      ...(args.grog && { grog: args.grog }),
      ...(args.highIronOrMn && { highIronOrMn: true }),
      ...(args.sheet && { sheet: args.sheet }),
      ...(args.bars?.length && { bars: args.bars }),
      ...(args.notes && { notes: [args.notes] }),
      ownedBy: userId,
      rev: 0,
      updatedAt: new Date()
    });
    await logActivityBy(actor, userId, 'create', 'clays', saved.toObject());
    return ok({ id: String(saved._id), rev: 0, name: saved.name, saved: true });
  },

  update_clay: async (args: UpdateClayArgs) => {
    await mayChange('clays:write');
    const mine = mongoose.isObjectIdOrHexString(args.id) ? { _id: args.id, ownedBy: userId } : null;
    const found = mine ? await Clay.findOne(mine).lean() : null;
    if (!mine || !found) throw new ToolProblem(`No clay with id ${args.id} in your account.`);

    const changes: Record<string, unknown> = {
      ...(args.name !== undefined && { name: args.name }),
      ...(args.kind !== undefined && { kind: args.kind }),
      ...(args.bodyClass !== undefined && { bodyClass: args.bodyClass }),
      ...(args.forming !== undefined && { forming: args.forming }),
      ...(args.manufacturer !== undefined && { manufacturer: args.manufacturer }),
      ...(args.color !== undefined && { color: args.color }),
      ...(args.grog !== undefined && { grog: args.grog }),
      ...(args.highIronOrMn !== undefined && { highIronOrMn: args.highIronOrMn }),
      ...(args.sheet !== undefined && { sheet: args.sheet }),
      ...(args.notes !== undefined && { notes: [args.notes] })
    };
    if (args.bars !== undefined) {
      changes.bars = args.bars;
    } else if (args.appendBar !== undefined) {
      const existingBars = Array.isArray(found.bars) ? found.bars : [];
      changes.bars = [...existingBars, { date: today(), ...args.appendBar }];
    }
    if (!Object.keys(changes).length) throw new ToolProblem('Give at least one field to change.');

    const before = await Clay.findOneAndUpdate({ ...mine, ...revFilter(args.rev) }, withBump(changes), {
      runValidators: true,
      returnDocument: 'before',
      lean: true
    });
    if (!before) {
      if (args.rev !== undefined) await staleProblem(Clay as unknown as RecordModel, mine, args.rev, 'clay');
      throw new ToolProblem(`No clay with id ${args.id} in your account.`);
    }
    await saveVersion('clays', before, actor.via, { tokenId });
    await logActivityBy(actor, userId, 'change', 'clays', { ...before, ...changes });
    return ok({
      id: String(before._id),
      rev: revOf(before) + 1,
      name: (changes.name as string | undefined) ?? before.name,
      changed: Object.keys(changes),
      undo: 'The clay as it was is kept as an earlier version so it can be undone on the website.'
    });
  },

  trash_clay: async ({ id, rev }: TrashClayArgs) => {
    await mayChange('clays:write');
    if (!(await countTokenDelete(tokenId))) {
      throw new ToolProblem(
        `Nothing was moved: this access token has moved ${TOKEN_DELETES_PER_HOUR} records to the Trash in the last hour, the most it may.`
      );
    }
    const user = mongoose.isObjectIdOrHexString(id) ? await User.findById(userId) : null;
    const trashed = user
      ? await moveToTrash(Clay as unknown as RecordModel, 'clays', user, id, actor.via, tokenId, new Date(), rev)
      : null;
    if (!trashed) throw new ToolProblem(`No clay with id ${id} in your account.`);
    if (trashed === TRASH_FULL) {
      throw new ToolProblem('Nothing was moved: the Trash is full.');
    }
    if ('conflict' in trashed) throw new ToolProblem(conflictText('clay', trashed.conflict));
    await stopSharing(id, userId);
    await logActivityBy(actor, userId, 'trash', 'clays', trashed.record);
    const until = new Date(Date.now() + TRASH_DAYS * 24 * 60 * 60 * 1000);
    return ok({
      kind: 'clay',
      id,
      ...(titleOf(trashed.record) && { name: titleOf(trashed.record) }),
      inTrashUntil: until.toISOString().slice(0, 10),
      undo: `It is in the Trash: the person can put it back from the Trash on the website for ${TRASH_DAYS} days.`
    });
  }
});

type GateFn = (
  tool: ClayWriteTool,
  permission: Permission,
  args: Record<string, unknown>,
  ctx: ServerContext
) => Promise<CallToolResult | InputRequiredResult>;

export const registerClayWriteTools = (server: McpServer, gated: GateFn): void => {
  server.registerTool(
    'create_clay',
    {
      title: 'Save a new clay or clay body',
      description: `Saves a new clay body, studio reclaim mix, slip, or engobe in your Glazecalc account. Only name is required (no raw-material recipe needed). ${NEEDS}`,
      inputSchema: createClayInput,
      annotations: ADDS
    },
    async (args, ctx) => guarded(() => gated('create_clay', 'clays:write', args, ctx))
  );

  server.registerTool(
    'update_clay',
    {
      title: 'Change one of my clays or log a test bar',
      description: `Updates one of your saved clays (an id from list_clays) or appends a SHAB / boil-check test bar via appendBar. The previous version is saved for undo. ${NEEDS}`,
      inputSchema: updateClayInput,
      annotations: REPLACES
    },
    async (args, ctx) => guarded(() => gated('update_clay', 'clays:write', args, ctx))
  );

  server.registerTool(
    'trash_clay',
    {
      title: 'Move one of my clays to the Trash',
      description: `Moves one of your clays to the Trash for ${TRASH_DAYS} days and stops its share link. ${NEEDS}`,
      inputSchema: trashClayInput,
      annotations: { ...REPLACES, idempotentHint: true }
    },
    async (args, ctx) => guarded(() => gated('trash_clay', 'clays:write', args, ctx))
  );
};
