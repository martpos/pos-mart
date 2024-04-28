export interface responseStatus {
  code?: number;
  message?: string;
}

export interface docsInventory extends responseStatus {
  docs?: inventory[] | undefined;
  totalDocs?: number;
  limit?: number;
  totalPages?: number;
  page?: number;
  pagingCounter?: number;
  hasPrevPage?: boolean;
  hasNextPage?: boolean;
  prevPage?: any;
  nextPage?: any;
}

export interface inventory {
  _id: string;
  uuid: string;
  name: string;
  description: string;
  creation_date: string;
  create_by: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface createInventoryProps {
  name: string;
  description?: string;
}

export interface resInventoryCud extends responseStatus {
  inventory: inventory;
}
export interface getAInventoryReturn extends responseStatus {
  inventory: inventory;
}
