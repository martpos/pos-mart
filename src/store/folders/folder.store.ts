import { Folder, ResponseFolder } from '@/models/services';
import { getFolderService } from '@/services';
import { create } from 'zustand';

type State = {
  folder: Folder | undefined;
  dataFolder: ResponseFolder | undefined;
  isLoadingFolder: boolean;
  last_folder_id: string | undefined;
};

type Actions = {
  getFolder: (folder_id: string) => void;
  refreshFolder: (folder_id: string, callback?: (data: ResponseFolder) => void) => void;
  setFolder: (folder: Folder | undefined) => void;
  resetFolder: () => void;
};

const initialState: State = {
  folder: undefined,
  isLoadingFolder: true,
  dataFolder: undefined,
  last_folder_id: undefined,
};

export const useFolderStore = create<State & Actions>((set) => ({
  ...initialState,
  setFolder: (folder) => {
    set({
      folder: undefined,
      dataFolder: undefined,
      isLoadingFolder: false,
      last_folder_id: folder?.mmid,
    });
    set({
      folder,
      dataFolder: {
        code: 200,
        is_error: false,
        message: 'Folder found',
        data: folder
          ? {
              document: folder,
            }
          : undefined,
      },
    });
  },
  getFolder: async (folder_id: string) => {
    set({
      isLoadingFolder: true,
      last_folder_id: folder_id,
    });
    const res = await getFolderService(folder_id);

    set({ dataFolder: res });
    if (res.data) {
      set({ folder: res.data.document });
    }

    set({ isLoadingFolder: false });
  },
  refreshFolder: async (folder_id: string, callback) => {
    set({ last_folder_id: folder_id });
    const res = await getFolderService(folder_id);
    set({ dataFolder: res });
    if (res.data && callback) {
      callback(res);
    }
    if (res.data) {
      set({ folder: res.data.document });
    }
  },
  resetFolder: () => set(initialState),
}));
