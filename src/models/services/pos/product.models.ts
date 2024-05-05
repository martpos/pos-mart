export interface createProduct {
  name: string;
  code: string;
  description: string;
  category: string;
  initial_cost: number;
  base_price: number;
  final_price: number;
  quantity_available: number;
  taxes: number;
  inventory_id: string;
  folder_id: string;
}

export interface product {
  uuid: string;
  name: string;
  description: string;
  code: string;
  quantity_available: number;
  initial_cost: number;
  base_price: number;
  taxes: number;
  final_price: number;
  category: string;
  creation_date: string;
  create_by: string;
  inventory_id: string;
  folder_id: string;
  _id: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface docsProduct {
  docs?: product[] | undefined;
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

export interface responseStatus {
  code: number;
  message: string;
}

export interface resCreatedProduct extends responseStatus {
  product: product;
}

export interface resInventoryProducts extends responseStatus {
  products: docsProduct;
}
export interface resFolderProducts extends responseStatus {
  products: docsProduct;
}
