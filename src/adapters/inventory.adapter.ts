import {
  EntityInventory,
  EntityInventoryPagination,
  Inventory,
  Pagination,
} from '@/models/services';

export function craeteAddaptedInventory(data: EntityInventory): Inventory {
  return {
    mmid: data.uuid,
    name: data.name,
    description: data.description,
    created_at: data.createdAt,
    updated_at: data.updatedAt,
  };
}

export function craeteAddaptedInventoryPagination(
  data: EntityInventoryPagination,
): Pagination<Inventory> {
  try {
    return {
      docs: data.docs.map((doc: any) => craeteAddaptedInventory(doc)),
      current_page: data.page,
      total_page: data.totalPages,
      total_items: data.totalDocs,
      limit: data.limit,
      can_next_page: data.hasNextPage,
      can_prev_page: data.hasPrevPage,
      canNextPage: data.hasNextPage,
      canPrevPage: data.hasPrevPage,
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
      canNextPage: false,
      canPrevPage: false,
    };
  }
}
