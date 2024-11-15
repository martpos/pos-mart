import { PLANS } from '@/data';
import { PlanType, PlanUsage } from '@/models/plan';

export const CURRENT_PLAN: PlanType = 'free';

export const DETAILS_PLAN = PLANS[CURRENT_PLAN];

export const USAGE_PLAN: {
  [key: string]: number;
} = {
  inventory: 1,
  folders: 2,
  products: 25,
  cash_register: 1,
  cash_register_closing: 3,
  invoices: 56,
  customers: 10,
  employees: 2,
  warehouses: 1,
  branches: 1,
  catalog: 1,
};

export const DATA_PLAN_USAGE_MOCK: PlanUsage = {
  ...PLANS[CURRENT_PLAN],
  features: PLANS[CURRENT_PLAN].features.map((feature) => {
    return {
      ...feature,
      usage: USAGE_PLAN[feature.type],
    };
  }),
};
