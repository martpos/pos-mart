import { PaginateResult } from '../paginate-results.models';
import { BasicProduct, StatusMessage } from './data';

export interface GetManyBasicProductsResponse extends StatusMessage {
  products: PaginateResult<BasicProduct | null> | null;
}

export interface DeleteManyBasicProductsResponse extends StatusMessage {
  products: {
    acknowledged: boolean;
    deletedCount: number;
  };
}

export interface CreateBasicProductsResponse extends StatusMessage {
  product: BasicProduct | null;
}
export interface DeleteBasicProductsResponse extends StatusMessage {
  product: BasicProduct | null;
}
