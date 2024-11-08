import { EntityInventory } from '@/models/services';

export interface AdapterInventory {
  mmid: string;
  name: string;
  description: string;
  updated_at: string;
  created_at: string;
}

export function adapterInventory(data: EntityInventory): AdapterInventory {
  return {
    mmid: data.uuid,
    name: data.name,
    description: data.description,
    created_at: data.createdAt,
    updated_at: data.updatedAt,
  };
}
