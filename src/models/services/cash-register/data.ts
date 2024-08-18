export interface CashRegister {
  uuid: string;
  mid: string;
  ref: string;
  pin: null | string;
  name: string;
  created_by: string;
  total_products_sold: number;
  money_generated: number;
  inventories: string[];
  createdAt: string;
  updatedAt: string;
}

export interface StatusMessage {
  code: number;
  message: string;
}

export interface DataCashRegister extends StatusMessage {
  cash_register: CashRegister | null;
}

export interface DocumentCashRegister {
  docs: CashRegister[] | null;
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: null;
  nextPage: null;
}
