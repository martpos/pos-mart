export interface AssignInventories {
  name?: string;
  inventory_id?: string;
}

export interface CashRegisters {
  id?: string;
  name?: string;
  code?: number;
  auth?: {
    id?: string;
  };
  authorized_persons?: string[];
  assigned_inventories?: AssignInventories[];
}

export interface updateCashRegistersTI extends CashRegisters {
  cash_registers_id: string;
}

export interface assignInventoriesTI {
  assign: AssignInventories[];
  cash_registers_id: string;
}

export interface CashRegistersData {
  boxes: {
    docs?: CashRegisters[];
    hasNextPage?: boolean;
    hasPrevPage?: false;
    limit?: number;
    nextPage?: number;
    page?: number;
    pagingCounter?: number;
    prevPage?: any;
    totalDocs?: number;
    totalPages?: number;
  };
  status: number;
}
