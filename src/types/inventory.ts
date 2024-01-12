import { TypeIdsBase } from "./ids";

export interface TypeFetchInventoryId {
  inventory: TypeInventory;
  message: string;
  status: number;
}

export interface TypeInventory extends TypeIdsBase {
  name: string;
  description: string;
  creation_date: string;
  create_by: string;
  createdAt: string;
  updatedAt: string;
}

export interface TypeCreateInventory {
  name: string;
  description?: string;
}

export interface TypeCreateInventoryEndpoint extends TypeCreateInventory {
  create_by: string;
}

export interface TypeUpdateInventory {
  name: string;
  description?: string;
  uuid: string;
}

export interface TypeFetchInventories {
  docs?: TypeInventory[];
  hasNextPage?: boolean;
  hasPrevPage?: false;
  limit?: number;
  nextPage?: number;
  page?: number;
  pagingCounter?: number;
  prevPage?: any;
  totalDocs?: number;
  totalPages?: number;
}
