import {
  CreateProductStandard,
  OptionsDocumentResponse,
  ResponseProductStandard,
} from '@/models/services';
import { createProductStandardService } from '@/services';
import { create } from 'zustand';

type State = {
  isCreatingProductStandard: boolean;
};

type Actions = {
  createProductStandard: (
    product: CreateProductStandard,
    options?: OptionsDocumentResponse,
    callback?: (data: ResponseProductStandard) => void,
  ) => void;
};

const initialState: State = {
  isCreatingProductStandard: false,
};

export const useCreateProductStandardStore = create<State & Actions>()((set) => ({
  ...initialState,
  createProductStandard(product, options, callback) {
    set({ isCreatingProductStandard: true });
    createProductStandardService(product, options, (data) => {
      if (callback) {
        callback(data);
      }
      set({ isCreatingProductStandard: false });
    });
  },
}));
