import {
  OptionsDocumentResponse,
  productStandardDocumentResponse,
  ProductStandardEntity,
} from '@/models';
import { getProductStandardService } from '@/services';
import { create } from 'zustand';

interface State {
  productStandard: ProductStandardEntity | null | undefined;
  dataProductStandard: productStandardDocumentResponse | undefined;
  isLoadingProductStandard: boolean;
  getProductStandard: (product_id: string, options?: OptionsDocumentResponse) => Promise<void>;
  resetProductStandardState: () => void;
}

const initialState = {
  productStandard: undefined,
  dataProductStandard: undefined,
  isLoadingProductStandard: false,
};

export const useProductStandardStore = create<State>((set, _get) => ({
  ...initialState,
  getProductStandard: async (product_id: string, options?: OptionsDocumentResponse) => {
    set({ isLoadingProductStandard: true });
    const data = await getProductStandardService(product_id, options);
    set({
      isLoadingProductStandard: false,
      dataProductStandard: data,
      productStandard: data?.data?.document,
    });
    if (data.data) {
      set({ dataProductStandard: data, productStandard: data?.data?.document });
    }
    set({ isLoadingProductStandard: false });
  },
  resetProductStandardState: () => {
    set(initialState);
  },
}));
