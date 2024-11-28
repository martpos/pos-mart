import { ResponseDataDocument, ResponseDataPagination } from '../api-response';
import {
  DocumentPaginationProductStandardResponse,
  DocumentProductStandardResponse,
} from './entity';

export type productStandardDocumentResponse = ResponseDataDocument<DocumentProductStandardResponse>;
export type productStandardPaginationResponse =
  ResponseDataPagination<DocumentPaginationProductStandardResponse>;
