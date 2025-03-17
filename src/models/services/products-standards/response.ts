import { ResponseDataDocument, ResponseDataPagination } from '../api-response';
import { EntityProductStandard, EntityPaginationProductStandard } from './entity';

export type ResponseProductStandard = ResponseDataDocument<EntityProductStandard>;
export type ResponseProductStandardPagination =
  ResponseDataPagination<EntityPaginationProductStandard>;
