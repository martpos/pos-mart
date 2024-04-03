export interface Dictionary {
  products: Products;
  layout_page: Layoutpage;
}

export interface Layoutpage {
  check_in: string;
  dashboard: string;
  cash_registers: string;
  inventories: string;
  customers: string;
  employees: string;
  account: string;
  business: string;
  settings: string;
}

export interface Products {
  cart: string;
}
