'use client';

import { DEFAULT_PAGINATION } from '@/data';
import {
  OptionsPaginationResponse,
  Pagination,
  ProductStandard,
  ProductStandardPagination,
  ResponseProductStandardPagination,
} from '@/models/services';
import { getProductsStandardByFolderService } from '@/services';
import { create } from 'zustand';

type State = {
  folderProductsStandard: ProductStandardPagination[] | undefined;
  paginationFolderProductsStandard: Pagination<ProductStandardPagination> | undefined;
  isLoadingFolderProductsStandard: boolean;
  isSearchProductsStandard: boolean;
  dataFolderProductsStandard: ResponseProductStandardPagination | undefined;
};

type Actions = {
  resetFolderProductsStandard: () => void;
  nextPageProductsStandard: (folder_id: string) => Promise<void>;
  prevPageProductsStandard: (folder_id: string) => Promise<void>;
  getFolderProductsStandard: (
    folder_id: string,
    options?: OptionsPaginationResponse,
    callback?: (data: ResponseProductStandardPagination) => void,
  ) => void;
  refreshFolderProductsStandard: (
    folder_id: string,
    options?: OptionsPaginationResponse,
    callback?: (data: ResponseProductStandardPagination) => void,
  ) => void;
  updateLocalFolderProductsStandard: (data: ProductStandard, product_standard_id: string) => void;
  deleteLocalFolderProductsStandard: (product_standard_id: string) => boolean;
  addLocalFolderProductsStandard: (data: ProductStandard) => void;
};

const initialState: State = {
  folderProductsStandard: undefined,
  isLoadingFolderProductsStandard: true,
  paginationFolderProductsStandard: undefined,
  isSearchProductsStandard: false,
  dataFolderProductsStandard: undefined,
};

export const useFolderProductsStandardStore = create<State & Actions>((set, get) => ({
  ...initialState,
  resetFolderProductsStandard: () => set(initialState),
  async getFolderProductsStandard(folder_id, options, callback) {
    set({ isLoadingFolderProductsStandard: true });
    if (options?.search && options.search !== '') {
      set({ isSearchProductsStandard: true });
    }
    const res = await getProductsStandardByFolderService(folder_id, options, callback);
    if (res.data) {
      set({
        folderProductsStandard: res.data.pagination?.docs || [],
        paginationFolderProductsStandard: {
          ...res.data.pagination,
          docs: res.data.pagination?.docs.sort(
            (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
          ),
        },
        isLoadingFolderProductsStandard: false,
        isSearchProductsStandard: false,
        dataFolderProductsStandard: res,
      });
      return;
    }
    set({
      folderProductsStandard: [],
      paginationFolderProductsStandard: DEFAULT_PAGINATION,
      isLoadingFolderProductsStandard: false,
      isSearchProductsStandard: false,
      dataFolderProductsStandard: res,
    });
  },
  async refreshFolderProductsStandard(folder_id, options, callback) {
    const res = await getProductsStandardByFolderService(folder_id, options, callback);
    if (res.data) {
      set({
        folderProductsStandard: res.data.pagination?.docs || [],
        paginationFolderProductsStandard: res.data.pagination,
        dataFolderProductsStandard: res,
      });
      return;
    }
    set({
      folderProductsStandard: [],
      paginationFolderProductsStandard: DEFAULT_PAGINATION,
      dataFolderProductsStandard: res,
    });
  },
  updateLocalFolderProductsStandard(data, product_standard_id) {
    const { folderProductsStandard, paginationFolderProductsStandard } = get();

    if (!folderProductsStandard) return;

    const updated = folderProductsStandard.map((product) =>
      product.mmid === product_standard_id ? { ...product, ...data } : product,
    );

    set({
      folderProductsStandard: updated,
      paginationFolderProductsStandard: {
        ...(paginationFolderProductsStandard || DEFAULT_PAGINATION),
        docs: updated,
      },
    });
  },
  deleteLocalFolderProductsStandard(product_standard_id) {
    const { folderProductsStandard, paginationFolderProductsStandard } = get();

    if (!folderProductsStandard || !paginationFolderProductsStandard) return false;

    const updated = folderProductsStandard.filter(
      (product) => product.mmid !== product_standard_id,
    );

    const isDeleted = updated.length < folderProductsStandard.length;

    if (isDeleted) {
      const updatedTotalItems = paginationFolderProductsStandard.total_items - 1;

      set({
        folderProductsStandard: updated,
        paginationFolderProductsStandard: {
          ...paginationFolderProductsStandard,
          docs: updated,
          total_items: updatedTotalItems,
        },
      });
    }

    return isDeleted;
  },
  addLocalFolderProductsStandard(data) {
    const { folderProductsStandard, paginationFolderProductsStandard } = get();

    const updatedProducts = [...(folderProductsStandard || []), data];
    const updatedTotalItems = (paginationFolderProductsStandard?.total_items || 0) + 1;

    set({
      folderProductsStandard: updatedProducts,
      paginationFolderProductsStandard: {
        ...(paginationFolderProductsStandard || DEFAULT_PAGINATION),
        docs: updatedProducts.sort(
          (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
        ),
        total_items: updatedTotalItems,
      },
    });
  },
  async nextPageProductsStandard(folder_id: string) {
    const { getFolderProductsStandard, paginationFolderProductsStandard } = get();
    if (paginationFolderProductsStandard?.canNextPage) {
      const { paginationFolderProductsStandard } = get();
      const currentPage = paginationFolderProductsStandard?.current_page || 1;
      getFolderProductsStandard(folder_id, {
        page: currentPage + 1,
      });
    }
  },
  prevPageProductsStandard: async (folder_id: string) => {
    const { getFolderProductsStandard, paginationFolderProductsStandard } = get();
    if (paginationFolderProductsStandard?.canPrevPage) {
      const { paginationFolderProductsStandard } = get();
      const currentPage = paginationFolderProductsStandard?.current_page || 1;
      getFolderProductsStandard(folder_id, {
        page: currentPage - 1,
      });
    }
  },
}));
