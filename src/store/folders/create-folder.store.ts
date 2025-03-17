import { CreateFolder, ResponseFolder } from '@/models/services';
import { createFolderService } from '@/services';
import { create } from 'zustand';

type State = {
  isCreatingFolder: boolean;
};

type Actions = {
  createFolder: (inventory: CreateFolder, callback?: (data: ResponseFolder) => void) => void;
};

const initialState: State = {
  isCreatingFolder: false,
};

export const useCreateFolderStore = create<State & Actions>((set) => ({
  ...initialState,
  createFolder(inventory, callback) {
    set({ isCreatingFolder: true });
    createFolderService(inventory, (data) => {
      if (callback) {
        callback(data);
      }
      set({ isCreatingFolder: false });
    });
  },
}));
