import { ResponseFolder } from '@/models/services';
import { deleteFolderService } from '@/services';
import { create } from 'zustand';

type State = {
  isDeletingFolder: boolean;
};

type Actions = {
  deleteFolder: (folder_id: string, callback?: (data: ResponseFolder) => void) => void;
};

const initialState: State = {
  isDeletingFolder: false,
};

export const useDeleteFolderStore = create<State & Actions>((set) => ({
  ...initialState,
  deleteFolder(inventory_id, callback) {
    set({ isDeletingFolder: true });
    deleteFolderService(inventory_id, (data) => {
      if (callback) {
        callback(data);
      }
      set({ isDeletingFolder: false });
    });
  },
}));
