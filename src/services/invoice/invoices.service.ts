import { handleAuthErrors, setTokenInterceptor } from '@/interceptors';
import { invoicesInstance as instance } from './invoices.instance';
import { InvoiceCreate, InvoiceParamsSelect, OptionsDocumentResponse } from '@/models';
import { ProductSoldCreate } from '@/models/services/product_sold/entity';
import { queryString } from '@/utilities';
import { toast } from 'sonner';
import { InvoiceDocumentResponse } from '@/models/services/invoices/response';

instance.interceptors.request.use(setTokenInterceptor);
instance.interceptors.response.use((response) => response, handleAuthErrors);

export async function createInvoiceService(
  invoice: InvoiceCreate,
  products: ProductSoldCreate[],
  options?: OptionsDocumentResponse<InvoiceParamsSelect[]>,
  callback?: (data: InvoiceDocumentResponse) => void,
) {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);

  const data = { ...invoice, products_sold: products };

  toast.promise(instance.post<InvoiceDocumentResponse>(`/createInvoice${query}`, data), {
    loading: 'Creating invoice...',
    success: (res) => {
      callback && callback(res?.data);
      return res.data.message;
    },
    error(err) {
      callback && callback(err?.response?.data);
      return err?.response?.data?.message;
    },
  });
}
