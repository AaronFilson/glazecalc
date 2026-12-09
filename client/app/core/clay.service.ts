import { Injectable, inject } from '@angular/core';
import { ApiResourceFactory, type Trashed } from './api-resource.service';
import type { Clay } from './models';

/** Removes computed-only client fields and trims oversized snapshots so trial saves stay well under 32 KB. */
export function cleanClayForSave(clay: Clay): Clay {
  const copy = { ...clay } as Clay & { computed?: unknown };
  delete copy.computed;
  if (Array.isArray(copy.materials)) {
    copy.materials = copy.materials.map((m) => ({
      ...(m._id ? { _id: m._id } : {}),
      name: m.name,
      amount: m.amount,
      ...(m.category ? { category: m.category } : {}),
      ...(m.ownedBy ? { ownedBy: m.ownedBy } : {}),
      fields: m.fields ?? [],
      percentmole: m.percentmole ?? 'percent',
      loi: m.loi ?? 0,
      ...(m.molecularweight !== undefined ? { molecularweight: m.molecularweight } : {}),
      ...(m.traits ? { traits: m.traits } : {}),
      ...(m.sheet?.density !== undefined ? { sheet: { density: m.sheet.density } } : {})
    }));
  }
  if (Array.isArray(copy.additives)) {
    copy.additives = copy.additives.map((a) => ({
      ...(a._id ? { _id: a._id } : {}),
      name: a.name,
      amount: a.amount,
      ...(a.unit ? { unit: a.unit } : {}),
      ...(a.category ? { category: a.category } : {}),
      ...(a.ownedBy ? { ownedBy: a.ownedBy } : {}),
      fields: a.fields ?? [],
      ...(a.percentmole ? { percentmole: a.percentmole } : {}),
      ...(a.loi !== undefined ? { loi: a.loi } : {})
    }));
  }
  return copy;
}

/** Calls for the clays collection (/api/clays). */
@Injectable({ providedIn: 'root' })
export class ClayService {
  private readonly resource = inject(ApiResourceFactory).for<Clay>('clays');

  getAll(): Promise<Clay[]> {
    return this.resource.getAll();
  }

  getStandard(): Promise<Clay[]> {
    return this.resource.getStandard();
  }

  create(clay: Clay): Promise<Clay> {
    return this.resource.create(cleanClayForSave(clay));
  }

  async update(id: string, clay: Clay): Promise<Clay> {
    const cleaned = cleanClayForSave(clay);
    const res = (await this.resource.change(id, cleaned)) as { rev?: number; updatedAt?: string };
    return {
      ...cleaned,
      _id: id,
      ...(typeof res?.rev === 'number' ? { rev: res.rev } : {}),
      ...(typeof res?.updatedAt === 'string' ? { updatedAt: res.updatedAt } : {})
    };
  }

  remove(clay: Clay): Promise<Trashed> {
    return this.resource.remove(clay);
  }
}
