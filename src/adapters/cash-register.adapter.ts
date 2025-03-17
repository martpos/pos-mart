/* eslint-disable @typescript-eslint/no-empty-object-type */
import { EntityCashRegisters } from '@/models/services';

export interface AdapterCashRegister extends Omit<EntityCashRegisters, 'pin' | 'inventories'> {
  inventories: number;
}

export function adapterCashRegister(data: EntityCashRegisters): AdapterCashRegister {
  return {
    mmid: data.mmid,
    name: data.name,
    created_at: data.created_at,
    updated_at: data.updated_at,
    inventories: data.inventories.length,
  };
}
