export interface EntityInventory {
  uuid: string;
  name: string;
  description: string;
  creation_date: string;
  create_by: string;
  createdAt: string;
  updatedAt: string;
}

export interface EntityInventoryPagination {
  docs: EntityInventory[] | [];
  totalDocs: 1;
  limit: 20;
  totalPages: 1;
  page: 1;
  pagingCounter: 1;
  hasPrevPage: false;
  hasNextPage: false;
  prevPage: null;
  nextPage: null;
}

export interface Inventory {
  mmid: string;
  name: string;
  description?: string | null;
  updated_at: string;
  created_at: string;
}

export type UpdateInventory = Pick<Inventory, 'name' | 'description'>;
export type CreateInventory = Pick<Inventory, 'name' | 'description'>;
