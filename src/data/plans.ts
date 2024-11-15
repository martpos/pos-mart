import { Plans } from '@/models/plan';

export const PLANS: Plans = {
  free: {
    type: 'free',
    price: 0,
    currency: 'USD',
    name: 'Free',
    description: 'Basic POS access with no advanced features or discounts.',
    features: [
      { limit: 1, feature: 'Inventory', type: 'inventory' },
      { limit: 5, feature: 'Folders per inventory', type: 'folders' },
      { limit: 100, feature: 'Products', type: 'products' },
      { limit: 1, feature: 'Cash register', type: 'cash_register' },
      { limit: 6, feature: 'Weekly cash register closures', type: 'cash_register_closing' },
      { limit: 120, feature: 'Weekly sales invoices', type: 'invoices' },
    ],
    no_features: ['Warehouses', 'Branches', 'Catalog', 'Customers', 'Employees'],
    discount_year: 0,
    discount_month: 0,
  },
  businessman: {
    price: 9,
    type: 'businessman',
    name: 'Businessman',
    currency: 'USD',
    description:
      'Access essential POS tools for small businesses, including basic inventory and sales tracking.',
    features: [
      { limit: 1, feature: 'Inventory', type: 'inventory' },
      { limit: 50, feature: 'Folders', type: 'folders' },
      { limit: 1500, feature: 'Products', type: 'products' },
      { limit: 1, feature: 'Cash register', type: 'cash_register' },
      { limit: 14, feature: 'Weekly cash register closures', type: 'cash_register_closing' },
      { limit: 600, feature: 'Weekly sales invoices', type: 'invoices' },
    ],
    no_features: ['Warehouses', 'Branches', 'Catalog', 'Customers', 'Employees'],
    discount_year: 10,
    discount_month: 0,
  },
  pro: {
    price: 25,
    currency: 'USD',
    type: 'pro',
    name: 'Pro',
    description:
      'Enhanced POS capabilities for growing businesses, with additional storage and tracking for products and customers.',
    features: [
      { limit: 5, feature: 'Inventories', type: 'inventory' },
      { limit: 100, feature: 'Folders', type: 'folders' },
      { limit: 5000, feature: 'Products', type: 'products' },
      { limit: 3, feature: 'Cash registers', type: 'cash_register' },
      { limit: 26, feature: 'Weekly Cash register closings', type: 'cash_register_closing' },
      { limit: 1800, feature: 'Weekly sales invoices', type: 'invoices' },
      { limit: 100, feature: 'Customers', type: 'customers' },
    ],
    no_features: ['Warehouses', 'Branches', 'Catalog', 'Employees'],
    discount_year: 10,
    discount_month: 0,
  },
  plus: {
    price: 45,
    currency: 'USD',
    type: 'plus',
    name: 'Plus',
    description:
      'Comprehensive POS solution for medium-sized businesses, with advanced inventory, sales, and customer management.',
    features: [
      { limit: 10, feature: 'Inventories', type: 'inventory' },
      { limit: 270, feature: 'Folders', type: 'folders' },
      { limit: 12000, feature: 'Products', type: 'products' },
      { limit: 8, feature: 'Cash registers', type: 'cash_register' },
      { limit: 50, feature: 'Weekly Cash register closings', type: 'cash_register_closing' },
      { limit: 3000, feature: 'Weekly Sales invoices', type: 'invoices' },
      { limit: 250, feature: 'Customers', type: 'customers' },
      { limit: 50, feature: 'Employees', type: 'employees' },
      { limit: 2, feature: 'Warehouses', type: 'warehouses' },
      { limit: 2, feature: 'Branches', type: 'branches' },
      { limit: 1, feature: 'Catalog', type: 'catalog' },
    ],
    no_features: [],
    discount_year: 10,
    discount_month: 0,
  },
  entrepreneur: {
    price: 70,
    currency: 'USD',
    type: 'entrepreneur',
    name: 'Entrepreneur',
    description:
      'All-inclusive POS system for large-scale operations, with extensive inventory, branch, and catalog management capabilities.',
    features: [
      { limit: 70, feature: 'Inventories', type: 'inventory' },
      { limit: 600, feature: 'Folders per inventory', type: 'folders' },
      { limit: Infinity, feature: 'Products', type: 'products' },
      { limit: 50, feature: 'Cash registers', type: 'cash_register' },
      { limit: Infinity, feature: 'Weekly Cash register closings', type: 'cash_register_closing' },
      { limit: Infinity, feature: 'Weekly Sales invoices', type: 'invoices' },
      { limit: 600, feature: 'Customers', type: 'customers' },
      { limit: 270, feature: 'Employees', type: 'employees' },
      { limit: 12, feature: 'Warehouses', type: 'warehouses' },
      { limit: 5, feature: 'Branches', type: 'branches' },
      { limit: 3, feature: 'Catalogs', type: 'catalog' },
    ],
    no_features: [],
    discount_year: 10,
    discount_month: 0,
  },
};

export const PLAN_FREE = PLANS.free;
export const PLAN_BUSINESSMAN = PLANS.businessman;
export const PLAN_PRO = PLANS.pro;
export const PLAN_PLUS = PLANS.plus;
export const PLAN_ENTREPRENEUR = PLANS.entrepreneur;
