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
  getProductsStandard: (
    folder_id: string,
    options?: OptionsPaginationResponse,
    callback?: (data: productStandardPaginationResponse) => void,
  ) => Promise<void>;
  refreshProductsStandard: (
    folder_id: string,
    options?: OptionsPaginationResponse,
    callback?: (data: productStandardPaginationResponse) => void,
  ) => void;
}

export const useProductsByFolderStore = create<State>((set, get) => ({
  //products standards store
  dataProductsStandard: undefined,
  paginationProductsStandard: undefined,
  productsStandard: undefined,
  isLoadingProductsStandard: true,
  getProductsStandard: async (
    folder_id: string,
    options?: OptionsPaginationResponse,
    callback?: (data: productStandardPaginationResponse) => void,
  ) => {
    set({ isLoadingProductsStandard: true });
    const productsStandard = await getProductsStandardByFolderService(folder_id, options, callback);
    set({
      dataProductsStandard: productsStandard,
      paginationProductsStandard: productsStandard.data.pagination,
      productsStandard: productsStandard.data.pagination.docs,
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
}));
