import { TypeDataBasic, TypeIdsBase } from "./base";

export interface TypeFolder extends TypeDataBasic, TypeIdsBase {
  message?: string;
  folder?: any;
  status?: string;
}

export interface TypeFetchFolders {
  docs?: TypeFolder[];
  hasNextPage?: boolean;
  hasPrevPage?: false;
  limit?: number;
  nextPage?: number;
  page?: number;
  pagingCounter?: number;
  prevPage?: any;
  totalDocs?: number;
  totalPages?: number;
}
