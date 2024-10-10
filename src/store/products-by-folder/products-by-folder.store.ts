import {
  DocumentPaginationProductStandardResponse,
  OptionsPaginationResponse,
  Pagination,
  productStandardPaginationResponse,
} from '@/models';
import { getProductsStandardByFolderService } from '@/services';
import { create } from 'zustand';

interface State {
  dataProductsStandard: productStandardPaginationResponse | undefined;
  paginationProductsStandard: Pagination<DocumentPaginationProductStandardResponse> | undefined;
  productsStandard: DocumentPaginationProductStandardResponse[] | undefined;
  isLoadingProductsStandard: boolean;
  isSearchProductsStandard: boolean;
  nextPageProductsStandard: (folder_id: string) => Promise<void>;
  prevPageProductsStandard: (folder_id: string) => Promise<void>;
  getProductsStandard: (
    folder_id: string,
    options?: OptionsPaginationResponse,
    callback?: (data: productStandardPaginationResponse) => void,
  ) => Promise<void>;
  refreshProductsStandard: (
    folder_id: string,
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
};

export const useProductsByFolderStore = create<State>((set, get) => ({
  //products standards store
  ...initialState,
  nextPageProductsStandard: async (folder_id: string) => {
    const { getProductsStandard, paginationProductsStandard } = get();
    if (paginationProductsStandard?.canNextPage) {
      const { paginationProductsStandard } = get();
      const currentPage = paginationProductsStandard?.current_page || 1;
      await getProductsStandard(folder_id, {
        page: currentPage + 1,
      });
    }
  },
  prevPageProductsStandard: async (folder_id: string) => {
    const { getProductsStandard, paginationProductsStandard } = get();
    if (paginationProductsStandard?.canPrevPage) {
      const { paginationProductsStandard } = get();
      const currentPage = paginationProductsStandard?.current_page || 1;
      await getProductsStandard(folder_id, {
        page: currentPage - 1,
      });
    }
  },
  getProductsStandard: async (
    folder_id: string,
    options?: OptionsPaginationResponse,
    callback?: (data: productStandardPaginationResponse) => void,
  ) => {
    set({ isLoadingProductsStandard: true });
    if (options?.search && options.search !== '') {
      set({ isSearchProductsStandard: true });
    }
    const productsStandard = await getProductsStandardByFolderService(folder_id, options, callback);
    set({
      dataProductsStandard: productsStandard,
      paginationProductsStandard: productsStandard?.data?.pagination,
      productsStandard: productsStandard?.data?.pagination?.docs,
      isSearchProductsStandard: false,
      isLoadingProductsStandard: false,
    });
  },
  refreshProductsStandard: (
    folder_id: string,
    options?: OptionsPaginationResponse,
    callback?: (data: productStandardPaginationResponse) => void,
  ) => {
    const { getProductsStandard } = get();
    getProductsStandard(folder_id, options, callback);
  },
  resetProductsStandardState: () => {
    set(initialState);
  },
}));
