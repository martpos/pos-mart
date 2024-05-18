import { PaginateResult } from "../paginate-results.models";
import { BasicProduct, StatusMessage } from "./data";

export interface GetManyBasicProductsResponse extends StatusMessage {
  products: PaginateResult<BasicProduct | null> | null;
}

export interface CreateBasicProductsResponse extends StatusMessage {
  product: BasicProduct | null;
}
