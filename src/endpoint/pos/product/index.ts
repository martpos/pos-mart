import { pos } from "@/endpoint/config";

export interface Product {
  name: string;
  description: string;
  code: string;
  quantity: number;
  initial_cost: number;
  base_price: number;
  taxes: string;
  final_price: number;
  category: string;
  inventory_id: string;
  folder_id: string;
  create_by: string;
}

export const createProduct = async (data: Product) => {
  return await pos.post("/product", data);
};
