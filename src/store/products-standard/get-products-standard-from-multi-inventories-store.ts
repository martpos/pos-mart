import {
  DocumentPaginationProductStandardResponse,
  OptionsPaginationResponse,
  Pagination,
  productStandardPaginationResponse,
} from '@/models';
import { getProductsStandardFromMultipleInventories } from '@/services';
import { create } from 'zustand';

interface State {
  dataProductsStandard: productStandardPaginationResponse | undefined;
  paginationProductsStandard: Pagination<DocumentPaginationProductStandardResponse> | undefined;
  productsStandard: DocumentPaginationProductStandardResponse[] | undefined;
  isLoadingProductsStandard: boolean;
  hasRefreshedProductsStandard: boolean;
  isSearchProductsStandard: boolean;
  nextPageProductsStandard: (inventories_id: string[] | undefined) => Promise<void>;
  prevPageProductsStandard: (inventories_id: string[] | undefined) => Promise<void>;
  getProductsStandard: (
    inventories_id: string[] | undefined,
    options?: OptionsPaginationResponse,
    callback?: (data: productStandardPaginationResponse) => void,
  ) => Promise<void>;
  refreshProductsStandard: (
    inventories_id: string[] | undefined,
    options?: OptionsPaginationResponse,
    callback?: (data: productStandardPaginationResponse) => void,
    reset?: boolean,
  ) => void;
  resetProductsStandardState: () => void;
}

const initialState = {
  dataProductsStandard: undefined,
  paginationProductsStandard: undefined,
  productsStandard: undefined,
  isLoadingProductsStandard: true,
  isSearchProductsStandard: false,
  hasRefreshedProductsStandard: false,
};

export const useProductsFromMultipleInventories = create<State>((set, get) => ({
  ...initialState,
  nextPageProductsStandard: async (inventories_id: string[] | undefined) => {
    const { getProductsStandard, paginationProductsStandard } = get();
    if (paginationProductsStandard?.canNextPage) {
      const { paginationProductsStandard } = get();
      const currentPage = paginationProductsStandard?.current_page || 1;
      await getProductsStandard(inventories_id, {
        page: currentPage + 1,
      });
    }
  },
  prevPageProductsStandard: async (inventories_id: string[] | undefined) => {
    const { getProductsStandard, paginationProductsStandard } = get();
    if (paginationProductsStandard?.canPrevPage) {
      const { paginationProductsStandard } = get();
      const currentPage = paginationProductsStandard?.current_page || 1;
      await getProductsStandard(inventories_id, {
        page: currentPage - 1,
      });
    }
  },
  getProductsStandard: async (
    inventories_id: string[] | undefined,
    options?: OptionsPaginationResponse,
    callback?: (data: productStandardPaginationResponse) => void,
  ) => {
    set({ isLoadingProductsStandard: true });
    if (options?.search && options.search !== '') {
      set({ isSearchProductsStandard: true });
    }
    const productsStandard = await getProductsStandardFromMultipleInventories(
      inventories_id,
      options,
      callback,
    );
    set({
      dataProductsStandard: productsStandard,
      paginationProductsStandard: productsStandard?.data?.pagination,
      productsStandard: productsStandard?.data?.pagination?.docs,
      isSearchProductsStandard: false,
      isLoadingProductsStandard: false,
    });
  },
  refreshProductsStandard: (
    inventories_id: string[] | undefined,
    options?: OptionsPaginationResponse,
    callback?: (data: productStandardPaginationResponse) => void,
  ) => {
    const { getProductsStandard } = get();
    set({ hasRefreshedProductsStandard: true });
    getProductsStandard(inventories_id, options, (data) => {
      callback && callback(data);
      set({ hasRefreshedProductsStandard: false });
    });
  },
  resetProductsStandardState: () => {
    set(initialState);
  },
}));
