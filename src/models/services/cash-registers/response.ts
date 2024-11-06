import { ResponseDataDocument, ResponseDataPagination } from '../response';
import { ResponseDocumentCashRegisters, ResponsePaginateDocumentCashRegisters } from './entity';

export type CashRegistersDocumentResponse = ResponseDataDocument<ResponseDocumentCashRegisters>;
export type CashRegistersUpdatedManyDocumentResponse =
  ResponseDataDocument<ResponseDocumentCashRegisters>;
export type CashRegistersPaginationResponse =
  ResponseDataPagination<ResponsePaginateDocumentCashRegisters>;
