import { Request, Response, Router } from 'express';
import { Transaction } from 'sequelize';
import { ModelCtor, Model } from 'sequelize-typescript';
import sequelize from '../config/database';
import { ResponseHandler } from '../utils/response.handler';
import { toPascalKeys } from '../utils/case.util';

type AnyModel = ModelCtor<Model>;

export interface CrudOptions {
  model: AnyModel;
  label: string;
  required?: string[];
  include?: any[];
  order?: any[];
  // FK field -> model whose rows must belong to the caller's organization
  refs?: Record<string, AnyModel>;
  filters?: string[];
  beforeCreate?: (data: any, orgId: number, t: Transaction) => Promise<void>;
  afterDelete?: (row: any, t: Transaction) => Promise<void>;
  lockUpdate?: string[];
}

const READONLY = ['Id', 'OrganizationId', 'CreatedAt', 'UpdatedAt'];

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export const fail = (req: Request, res: Response, e: unknown, fallback: string) => {
  const err = e instanceof Error ? e : new Error(String(e));
  const status = e instanceof HttpError ? e.status : 500;
  return ResponseHandler.failure(req, res, fallback, status, err);
};

export const assertOwned = async (model: AnyModel, id: any, orgId: number, t?: Transaction) => {
  const row = await (model as any).findOne({ where: { Id: id, OrganizationId: orgId }, transaction: t });
  if (!row) throw new HttpError(400, `${model.name} ${id} not found in this organization`);
  return row;
};

export const pick = (model: AnyModel, body: any) => {
  const attrs = Object.keys((model as any).rawAttributes).filter((k) => !READONLY.includes(k));
  const data = toPascalKeys(body);
  return Object.fromEntries(Object.entries(data).filter(([k]) => attrs.includes(k)));
};

export const crudRouter = (opts: CrudOptions): Router => {
  const router = Router();
  const { model, label } = opts;
  const org = (req: Request) => req.user.organizationId as number;

  const checkRefs = async (data: any, orgId: number, t?: Transaction) => {
    for (const [field, refModel] of Object.entries(opts.refs || {})) {
      if (data[field] != null) await assertOwned(refModel, data[field], orgId, t);
    }
  };

  router.post('/', async (req, res) => {
    try {
      const orgId = org(req);
      const data: any = pick(model, req.body);
      for (const f of opts.required || []) {
        if (data[f] === undefined || data[f] === null || data[f] === '') throw new HttpError(400, `${f} is required`);
      }
      const row = await sequelize.transaction(async (t) => {
        await checkRefs(data, orgId, t);
        data.OrganizationId = orgId;
        if (opts.beforeCreate) await opts.beforeCreate(data, orgId, t);
        return await (model as any).create(data, { transaction: t });
      });
      ResponseHandler.success(req, res, `${label} created successfully`, 201, row);
    } catch (e) {
      fail(req, res, e, `Failed to create ${label}`);
    }
  });

  router.get('/', async (req, res) => {
    try {
      const where: any = { OrganizationId: org(req) };
      for (const f of opts.filters || []) {
        const key = f.charAt(0).toLowerCase() + f.slice(1);
        if (req.query[key] !== undefined && req.query[key] !== '') where[f] = req.query[key];
      }
      const rows = await (model as any).findAll({ where, include: opts.include, order: opts.order || [['Id', 'DESC']] });
      ResponseHandler.success(req, res, `${label} list retrieved successfully`, 200, rows);
    } catch (e) {
      fail(req, res, e, `Failed to retrieve ${label} list`);
    }
  });

  router.get('/:id', async (req, res) => {
    try {
      const row = await (model as any).findOne({ where: { Id: req.params.id, OrganizationId: org(req) }, include: opts.include });
      if (!row) throw new HttpError(404, `${label} not found`);
      ResponseHandler.success(req, res, `${label} retrieved successfully`, 200, row);
    } catch (e) {
      fail(req, res, e, `Failed to retrieve ${label}`);
    }
  });

  router.put('/:id', async (req, res) => {
    try {
      const orgId = org(req);
      const data: any = pick(model, req.body);
      for (const f of opts.lockUpdate || []) delete data[f];
      await sequelize.transaction(async (t) => {
        const row = await (model as any).findOne({ where: { Id: req.params.id, OrganizationId: orgId }, transaction: t });
        if (!row) throw new HttpError(404, `${label} not found`);
        await checkRefs(data, orgId, t);
        await row.update(data, { transaction: t });
      });
      const updated = await (model as any).findOne({ where: { Id: req.params.id, OrganizationId: orgId }, include: opts.include });
      ResponseHandler.success(req, res, `${label} updated successfully`, 200, updated);
    } catch (e) {
      fail(req, res, e, `Failed to update ${label}`);
    }
  });

  router.delete('/:id', async (req, res) => {
    try {
      await sequelize.transaction(async (t) => {
        const row = await (model as any).findOne({ where: { Id: req.params.id, OrganizationId: org(req) }, transaction: t });
        if (!row) throw new HttpError(404, `${label} not found`);
        if (opts.afterDelete) await opts.afterDelete(row, t);
        await row.destroy({ transaction: t });
      });
      ResponseHandler.success(req, res, `${label} deleted successfully`, 200, null);
    } catch (e) {
      fail(req, res, e, `Failed to delete ${label}`);
    }
  });

  return router;
};
