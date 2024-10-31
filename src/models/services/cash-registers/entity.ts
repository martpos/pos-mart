// Definitions
export interface EntityCashRegisters {
  mmid: string;
  name: string;
  pin: number | null;
  inventories: string[];
  created_at: Date;
  updated_at: Date;
}

//Operations
export type OperationCreateCashRegisters = Pick<EntityCashRegisters, 'name'>;
export type OperationUpdateCashRegisters = Pick<EntityCashRegisters, 'name' | 'pin'>;

//Responses
export type ResponsePaginateDocumentCashRegisters = Omit<EntityCashRegisters, 'pin'>;
export type ResponseDocumentCashRegisters = EntityCashRegisters;
export type ResponseDocumentUpdatedManyCashRegisters = {
  acknowledged: boolean;
  matched_count: number;
  modified_count: number;
  upserted_count: number;
};
