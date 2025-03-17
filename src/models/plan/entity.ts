export type PlanType = 'free' | 'entrepreneur' | 'pro' | 'plus' | 'businessman';

export type Plans = {
  [key in PlanType]: Plan;
};

export interface Benefits {
  limit: number;
  feature: string;
  type: string;
}

export interface Plan {
  type: string;
  name: string;
  description: string;
  features: Benefits[];
  no_features: string[];
  price: number;
  currency: string;
  discount_year: number;
  discount_month: number;
}

export interface BenfitsUsage extends Benefits {
  usage: number;
}

export interface PlanUsage extends Plan {
  features: BenfitsUsage[];
}
