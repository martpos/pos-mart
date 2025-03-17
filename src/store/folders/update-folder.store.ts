import { ResponseFolder, UpdateFolder } from '@/models/services';
import { updateFolderService } from '@/services';
import { create } from 'zustand';

type State = {
  isUpdatingFolder: boolean;
};

type Actions = {
  updateFolder: (data: UpdateFolder, callback?: (data: ResponseFolder) => void) => Promise<void>;
};

const initialState: State = {
  isUpdatingFolder: false,
};

export const useUpdateFolderStore = create<State & Actions>((set) => ({
  ...initialState,
  updateFolder: async (data, callback) => {
    set({ isUpdatingFolder: true });
    await updateFolderService(data, (data) => {
      set({ isUpdatingFolder: false });
      if (callback) {
        callback(data);
      }
    });
  },
}));
