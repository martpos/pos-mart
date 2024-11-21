'use client';

import { DEFAULT_PAGINATION } from '@/data';
import { Folder, Pagination } from '@/models/services';
import { getInventoryFoldersService } from '@/services';
import { create } from 'zustand';

type State = {
  folders: Folder[] | undefined;
  paginationFolders: Pagination<Folder> | undefined;
  isLoadingFolders: boolean;
};

type Actions = {
  getFolders: (inventory_id: string) => void;
  refreshFolders: (inventory_id: string) => void;
  updateLocalFolder: (data: Folder, folder_id: string) => void;
  deleteLocalFolder: (folder_id: string) => boolean;
  addLocalFolder: (data: Folder) => void;
  resetFolders: () => void;
};

const initialState: State = {
  folders: undefined,
  isLoadingFolders: false,
  paginationFolders: undefined,
};

export const useFoldersStore = create<State & Actions>((set, get) => ({
  ...initialState,
  resetFolders: () => set(initialState),
  async getFolders(inventory_id) {
    set({ isLoadingFolders: true });
    const res = await getInventoryFoldersService(inventory_id);
    if (res.data) {
      set({
        folders: res.data.pagination?.docs || [],
        paginationFolders: res.data.pagination,
        isLoadingFolders: false,
      });
      return;
    }
    set({
      folders: [],
      paginationFolders: DEFAULT_PAGINATION,
      isLoadingFolders: false,
    });
  },
  async refreshFolders(inventory_id) {
    const res = await getInventoryFoldersService(inventory_id);
    if (res.data) {
      set({
        folders: res.data.pagination?.docs || [],
        paginationFolders: res.data.pagination,
      });
      return;
    }
    set({
      folders: [],
      paginationFolders: DEFAULT_PAGINATION,
    });
  },
  updateLocalFolder(data, folder_id) {
    const { folders, paginationFolders } = get();

    if (!folders) return;

    const updatedInventories = folders.map((folder) =>
      folder.mmid === folder_id ? { ...folder, ...data } : folder,
    );

    set({
      folders: updatedInventories,
      paginationFolders: {
        ...(paginationFolders || DEFAULT_PAGINATION),
        docs: updatedInventories,
      },
    });
  },
  deleteLocalFolder(folder_id) {
    const { folders, paginationFolders } = get();

    if (!folders || !paginationFolders) return false;

    const updatedDocs = folders.filter((folder) => folder.mmid !== folder_id);

    const isDeleted = updatedDocs.length < folders.length;

    if (isDeleted) {
      const updatedTotalItems = paginationFolders.total_items - 1;

      set({
        folders: updatedDocs,
        paginationFolders: {
          ...paginationFolders,
          docs: updatedDocs,
          total_items: updatedTotalItems,
        },
      });
    }

    return isDeleted;
  },
  addLocalFolder(data) {
    const { folders, paginationFolders } = get();

    const updatedDocs = [...(folders || []), data];
    const updatedTotalItems = (paginationFolders?.total_items || 0) + 1;

    set({
      folders: updatedDocs,
      paginationFolders: {
        ...(paginationFolders || DEFAULT_PAGINATION),
        docs: updatedDocs,
        total_items: updatedTotalItems,
      },
    });
  },
}));
