import mongoose from 'mongoose';
import body from '../../lib/body/index.js';
import firing from '../../lib/cones/firing.js';
import type { FiringBlock } from '../../lib/cones/firing.js';
import { idemKeyField, indexIdemKey } from './idempotency.ts';
import { libraryInfo } from './library_info.ts';
import { keepUuidOwn, uuidField } from './uuid.ts';

/** Non-glaze recipe kinds stored in the clays collection. */
export const CLAY_KINDS = body.RECIPE_TYPES.filter((t) => t.body).map((t) => t.value);
export const BODY_CLASS_VALUES = body.BODY_CLASSES.map((c) => c.value);
export const FORMING_VALUES = body.FORMING_METHODS.map((f) => f.value);
export const WATER_BASIS_VALUES = body.WATER_BASES.map((w) => w.value);

/** Array bounds for a Clay record (kept safely inside RECORD_MOST and trial payload budgets). */
export const CLAY_LIMITS = { bars: 100, materials: 40, additives: 40, slipSteps: 50 } as const;

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// A clay body, casting slip, slip, engobe, or terra sigillata (docs/adr/0032-clays-and-clay-bodies.md).
// Saves with or without a batch recipe: `name` is the only required user field, so bagged commercial
// clays and studio reclaim sit beside formulated bodies and slips in one collection.
const claySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 200 },
  // Explicit ASCII URL slug for standard clays with non-Latin names (e.g. shigaraki-shirotsuchi).
  slug: {
    type: String,
    trim: true,
    lowercase: true,
    maxlength: 120,
    validate: { validator: (v: string) => !v || SLUG_RE.test(v), message: 'invalid slug' }
  },
  // Native market language of a standard clay's prose (BCP 47 code, e.g. 'en', 'de', 'ja', 'ko').
  lang: { type: String, trim: true, maxlength: 16 },
  ownedBy: { type: String, required: true },
  ...uuidField,
  rev: { type: Number, default: 0 },
  ...idemKeyField,
  date: String,
  notes: { type: [String] },
  kind: { type: String, enum: CLAY_KINDS, default: 'clay body' },
  bodyClass: {
    type: String,
    validate: {
      validator: (v: string | null | undefined) =>
        v === null || v === undefined || v === '' || BODY_CLASS_VALUES.includes(v as never),
      message: 'not a body class'
    }
  },
  forming: {
    type: String,
    validate: {
      validator: (v: string | null | undefined) =>
        v === null || v === undefined || v === '' || FORMING_VALUES.includes(v as never),
      message: 'not a forming method'
    }
  },
  // Standard commercial clay UUID this user record was cloned from or tracks.
  standardUuid: { type: String, maxlength: 64 },
  firedAt: {
    type: mongoose.Schema.Types.Mixed,
    set: (block: unknown) =>
      block === null || block === undefined || firing.firingProblem(block)
        ? block
        : firing.cleanFiring(block as FiringBlock),
    validate: {
      validator: (block: unknown) => block === null || block === undefined || firing.firingProblem(block) === null,
      message: 'not a firing'
    }
  },
  color: { type: String, maxlength: 300 },
  grog: { type: String, maxlength: 300 },
  highIronOrMn: Boolean,
  // Dilatometric thermal expansion printed on a primary TDS (e.g. { value: 6.4, range: '20-400 °C' }).
  wak: { type: mongoose.Schema.Types.Mixed },
  // Calcined oxide wt% analysis, only where printed on a primary TDS.
  analysis: { type: mongoose.Schema.Types.Mixed },
  // Custom maturity targets ({ absorption?: { min?, max? }, shrinkage?: { min?, max? } }).
  targets: { type: mongoose.Schema.Types.Mixed },
  // Studio test-bar measurements (SHAB / ASTM C373 / pyroplastic sag).
  bars: {
    type: [mongoose.Schema.Types.Mixed],
    default: undefined,
    validate: {
      validator: (list: unknown[] | undefined) => !list || list.length <= CLAY_LIMITS.bars,
      message: 'too many bars'
    }
  },
  // Optional batch recipe lines (absent for commercial bagged clays and spec-only studio clays).
  materials: {
    type: [mongoose.Schema.Types.Mixed],
    default: undefined,
    validate: {
      validator: (list: unknown[] | undefined) => !list || list.length <= CLAY_LIMITS.materials,
      message: 'too many materials'
    }
  },
  additives: {
    type: [mongoose.Schema.Types.Mixed],
    default: undefined,
    validate: {
      validator: (list: unknown[] | undefined) => !list || list.length <= CLAY_LIMITS.additives,
      message: 'too many additives'
    }
  },
  water: {
    type: mongoose.Schema.Types.Mixed,
    validate: {
      validator: (w: unknown) => {
        if (w === null || w === undefined) return true;
        if (typeof w !== 'object' || Array.isArray(w)) return false;
        const { amount, basis } = w as { amount?: unknown; basis?: unknown };
        if (amount !== undefined && amount !== null && amount !== '') {
          const n = Number(amount);
          if (!Number.isFinite(n) || n < 0 || n > 1000) return false;
        }
        if (basis !== undefined && basis !== null && basis !== '' && !WATER_BASIS_VALUES.includes(basis as never)) {
          return false;
        }
        return true;
      },
      message: 'invalid water'
    }
  },
  sgTarget: { type: Number, min: 1.01, max: 2.5 },
  slipSteps: {
    type: [mongoose.Schema.Types.Mixed],
    default: undefined,
    validate: {
      validator: (list: unknown[] | undefined) => !list || list.length <= CLAY_LIMITS.slipSteps,
      message: 'too many slip steps'
    }
  },
  // Target base clay body for decorating slips, engobes, and terra sigillata.
  baseClay: { type: mongoose.Schema.Types.Mixed },
  updatedAt: Date,
  ...libraryInfo
});

claySchema.index({ ownedBy: 1, _id: 1 });
indexIdemKey(claySchema);
keepUuidOwn(claySchema);

export default mongoose.model('Clay', claySchema);
