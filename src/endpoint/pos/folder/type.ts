export interface getInventoryFolders {
  inventory_id: string;
  create_by: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}
export interface Folder {
  name: string;
  description: string;
  inventory_id: string;
  create_by: string;
}
export interface getAFolder {
  folder_id: string;
  create_by: string;
}
export interface updateFolder {
  name: string;
  description: string;
  folder_id: string;
}
export interface searchInventoryFolders {
  create_by: string;
  inventory_id: string;
  query: string;
}
export interface searchFolders {
  create_by: string;
  query: string;
}
export interface deleteInventoryFolder {
  create_by: string;
  inventory_id: string;
}
