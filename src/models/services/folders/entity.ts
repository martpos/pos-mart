export interface EntityFolder {
  uuid: string;
  name: string;
  description: string | null;
  create_by: string;
  createdAt: string;
  updatedAt: string;
  inventory_id: string;
}

export interface EntityFolderPagination {
  docs: EntityFolder[] | [];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: false;
  hasNextPage: false;
  prevPage: null;
  nextPage: null;
}

export interface Folder {
  mmid: string;
  name: string;
  description?: string | null;
  updated_at: string;
  created_at: string;
  inventory_id: string;
}

export interface UpdateFolder extends Pick<Folder, 'name' | 'description' | 'inventory_id'> {
  folder_id: string;
}
export type CreateFolder = Pick<Folder, 'name' | 'description' | 'inventory_id'>;
