// Definición de tipos para los detalles de apertura y cierre
interface OpeningDetails {
  status: boolean;
  date: string | null;
}

export interface TypeCashRegisterStatus {
  details: {
    open: OpeningDetails;
    close: OpeningDetails;
  };
  auth: {
    id: string;
  };
  _id: string;
  id: string;
  ref: string;
  status: boolean;
  cash_register_id: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// Definición de tipo para la información de paginación
interface TypeFetchCashRegisterStatus {
  docs: TypeCashRegisterStatus[];
  totalDocs: number;
  offset: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}
