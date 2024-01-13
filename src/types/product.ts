import { TypeDataBasic, TypeIdsBase } from "./base";

export interface TypeProduct extends TypeIdsBase, TypeDataBasic {
  code: number;
  base_price: number;
  category: string;
  final_price: number;
  initial_cost: number;
  folder_id: string;
  inventory_id: string;
  quantity: number;
  taxes: string;
}

export interface TypeFetchProducts {
  docs?: TypeProduct[];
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
