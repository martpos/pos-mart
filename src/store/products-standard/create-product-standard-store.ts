import { CreateProductStandardType, OptionsDocumentResponse, productStandardDocumentResponse } from '@/models';
import { createProductStandardService } from '@/services';
import { create } from 'zustand';

interface State {
  isCreatingProductStandard: boolean;
  createProductStandard: (
    product: CreateProductStandardType,
    options?: OptionsDocumentResponse,
    callback?: (data: productStandardDocumentResponse) => void,
  ) => Promise<void>;
}

export const useCreateProductStandardStore = create<State>((set) => ({
  isCreatingProductStandard: false,
  createProductStandard: async (product, options, callback) => {
    set({ isCreatingProductStandard: true });
    createProductStandardService(product, options, (data) => {
      set({ isCreatingProductStandard: false });
      callback && callback(data);
    });
  },
}));
