export interface CreateFolder {
  name: string;
  description: string | null | undefined;
  inventory_id: string;
}

export interface UpdateFolder {
  name: string;
  description: string | null | undefined;
  inventory_id: string;
  folder_id: string;
}

interface responseStatus {
  code?: number;
  message?: string;
}

export interface docsFolder {
  docs?: folder[];
  totalDocs?: number;
  limit?: number;
  totalPages?: number;
  page?: number;
  pagingCounter?: number;
  hasPrevPage?: boolean;
  hasNextPage?: boolean;
  prevPage?: any;
  nextPage?: any;
  recent: folder[];
}

export interface folder {
  uuid: string;
  mid: string;
  name: string;
  description: string;
  creation_date: string;
  create_by: string;
  inventory_id: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface resFolderCud extends responseStatus {
  folder: folder;
}

export interface resDeleteFolder extends responseStatus {
  folder: folder;
}

export interface returnFolders extends responseStatus {
  folders: docsFolder;
}

export interface resDeleteFolders extends responseStatus {
  folders: docsFolder;
}
export interface resSearchInventoryFolders extends responseStatus {
  folders: folder[];
}

export interface returnFolder extends responseStatus {
  folder: folder;
}

export interface resDeleteInventoryFolder extends responseStatus {
  folders: {
    acknowledged: boolean;
    deletedCount: number;
  };
}
