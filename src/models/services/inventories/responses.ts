import { ResponseDataDocument, ResponseDataPagination } from '../api-response';
import { EntityInventory, Inventory, EntityInventoryPagination } from './entity';

export type EntityResponseInventory = {
  code: number;
  message: string;
  inventory: EntityInventory;
};

export type EntityResponseInventoryPagination = {
  code: number;
  message: string;
  inventory: EntityInventoryPagination;
};

export type ResponseInventory = ResponseDataDocument<Inventory | null>;
export type ResponseInventoryPagination = ResponseDataPagination<Inventory | null>;
