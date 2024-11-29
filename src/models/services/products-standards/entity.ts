// Definitions
export interface ProductStandardImage {
  url: string;
  id: string;
}

export interface ProductStandardTemporaryDiscount {
  discount_amount: number;
  expiration_date: Date;
}

export enum ProductStandardStatus {
  ACTIVE = 'active',
  DISCONTINUED = 'discontinued',
}

export interface ProductStandardEntity {
  mmid: string;
  name: string;
  category: string | null;
  initial_price: number;
  iva: number;
  final_price: number;
  final_price_plus_iva: number;
  available_quantity: number;
  low_stock_threshold: number;
  barcode: string;
  description: string | null;
  temporary_discount: ProductStandardTemporaryDiscount | null;
  main_image: ProductStandardImage | null;
  additional_images: ProductStandardImage[] | null;
  status: ProductStandardStatus;
  additional_fees: number;
  folder_id: string;
  inventory_id: string;
  created_at: Date;
  updated_at: Date;
}

//Operations
export interface CreateProductStandardType {
  name: string;
  initial_price: number;
  final_price: number;
  iva: number;
  available_quantity: number;
  low_stock_threshold: number;
  barcode: string;
  additional_fees: number;
  folder_id: string;
  inventory_id: string;
  account_id: string;
  description?: string | null;
  temporary_discount?: ProductStandardTemporaryDiscount | null;
  category?: string | null;
  main_image?: File | null;
  additional_images?: File[] | null;
}

export interface UpdatedMainImageProductStandard {
  main_image_file: File | undefined;
  main_image_id: string | undefined;
  type_action_image: 'remove' | 'upload';
}

export interface EditProductStandardType {
  name: string;
  description: string;
  initial_price: number;
  final_price: number;
  iva: number;
  available_quantity: number;
  low_stock_threshold: number;
  barcode: string;
  temporary_discount: ProductStandardTemporaryDiscount | null;
  additional_fees: number;
  category: string;
  main_image?: UpdatedMainImageProductStandard;
}

export type DocumentProductStandardResponse = ProductStandardEntity;

export type DocumentPaginationProductStandardResponse = Pick<
  ProductStandardEntity,
  | 'name'
  | 'category'
  | 'available_quantity'
  | 'barcode'
  | 'final_price'
  | 'final_price_plus_iva'
  | 'iva'
  | 'created_at'
  | 'mmid'
  | 'status'
  | 'folder_id'
  | 'inventory_id'
  | 'initial_price'
  | 'main_image'
  | 'low_stock_threshold'
>;

export interface ProductStandardPagination extends DocumentPaginationProductStandardResponse {}

export interface ProductStandard extends ProductStandardEntity {}
