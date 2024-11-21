import { ResponseDataDocument, ResponseDataPagination } from '../api-response';
import { EntityFolder, EntityFolderPagination, Folder } from './entity';

export type EntityResponseFolder = {
  code: number;
  message: string;
  inventory: EntityFolder;
};

export type EntityResponseFolderPagination = {
  code: number;
  message: string;
  folders: EntityFolderPagination;
};

export type ResponseFolder = ResponseDataDocument<Folder>;
export type ResponseFolderPagination = ResponseDataPagination<Folder>;
