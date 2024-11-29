import {
  Pagination,
  ProductStandard,
  ProductStandardEntity,
  ProductStandardPagination,
} from '@/models/services';

export function craeteAddaptedProductStandard(data: ProductStandardEntity): ProductStandard {
  return {
    mmid: data.mmid,
    name: data.name,
    description: data.description,
    created_at: data.created_at,
    updated_at: data.updated_at,
    category: data.category,
    initial_price: data.initial_price,
    iva: data.iva,
    final_price: data.final_price,
    final_price_plus_iva: data.final_price_plus_iva,
    available_quantity: data.available_quantity,
    low_stock_threshold: data.low_stock_threshold,
    barcode: data.barcode,
    status: data.status,
    additional_fees: data.additional_fees,
    folder_id: data.folder_id,
    inventory_id: data.inventory_id,
    main_image: data.main_image,
    additional_images: data.additional_images,
    temporary_discount: data.temporary_discount,
  };
}

export function craeteAddaptedInventoryPagination(
  data: Pagination<ProductStandardPagination>,
): Pagination<ProductStandardPagination> {
  try {
    return {
      docs: data.docs,
      current_page: data.current_page,
      total_page: data.total_page,
      total_items: data.total_items,
      limit: data.limit,
      can_next_page: data.can_next_page,
      can_prev_page: data.can_prev_page,
    };
  } catch (error) {
    console.error('Error adapterInventoryPagination:', error);
    return {
      docs: [],
      current_page: 0,
      total_page: 0,
      total_items: 0,
      limit: 0,
      can_next_page: false,
      can_prev_page: false,
    };
  }
}
