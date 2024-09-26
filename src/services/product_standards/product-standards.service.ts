import { handleAuthErrors, setTokenInterceptor } from '@/interceptors';
import { CreateProductStandardType, OptionsDocumentResponse, productStandardDocumentResponse } from '@/models';
import { queryString } from '@/utilities';
import { toast } from 'sonner';
import { productStandardInstance as instance } from './product-standards.instance';

instance.interceptors.request.use(setTokenInterceptor);
instance.interceptors.response.use((response) => response, handleAuthErrors);

export const createProductStandardService = async (
  product: CreateProductStandardType,
  options?: OptionsDocumentResponse,
  callback?: (data: productStandardDocumentResponse) => void,
): Promise<void> => {
  const query = queryString([
    {
      name: 'select',
      value: options?.select?.join(',') || '',
    },
    {
      name: 'lang',
      value: options?.language || 'en',
    },
    {
      name: 'response_type',
      value: options?.response_type || '',
    },
  ]);

  let form = new FormData();
  form.append('name', product.name);
  form.append('initial_price', product.initial_price.toString());
  form.append('final_price', product.final_price.toString());
  form.append('iva', product.iva.toString());
  form.append('available_quantity', product.available_quantity.toString());
  form.append('low_stock_threshold', product.low_stock_threshold.toString());
  form.append('barcode', product.barcode);
  form.append('additional_fees', product.additional_fees.toString());
  form.append('folder_id', product.folder_id);
  form.append('inventory_id', product.inventory_id);
  form.append('account_id', product.account_id);

  // Optional fields
  if (product.description !== undefined && product.description !== null) {
    form.append('description', product.description);
  }
  if (product.temporary_discount) {
    form.append('temporary_discount[discount_amount]', product.temporary_discount.discount_amount.toString());
    form.append('temporary_discount[expiration_date]', product.temporary_discount.expiration_date.toString());
  }
  if (product.category !== undefined && product.category !== null) {
    form.append('category', product.category);
  }

  // Handling files
  if (product.main_image) {
    form.append('main_image', product.main_image);
  }

  if (product.additional_images) {
    product.additional_images.forEach((file) => {
      form.append(`additional_images`, file);
    });
  }

  const promise = instance.post<productStandardDocumentResponse>(`/?${query}`, form, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  toast.promise(promise, {
    loading: 'Creating Product Standard',
    success: (res) => {
      callback && callback(res.data);
      return res.data.message;
    },
    error: (err) => {
      callback && callback(err.response.data);
      return err.response.data.message;
    },
  });
};

// export const updateProductStandardService = async (): Promise<productStandardDocumentResponse> => {
//   try {
//   } catch (error) {}
// };

// export const deleteProductStandardService = async (): Promise<productStandardDocumentResponse> => {
//   try {
//   } catch (error) {}
// };

// export const getProductStandardService = async (): Promise<productStandardDocumentResponse> => {
//   try {
//   } catch (error) {}
// };

// export const getProductsStandardByFolderService = async (): Promise<productStandardPaginationResponse> => {
//   try {
//   } catch (error) {}
// };

// export const getProductsStandardByInventoryService = async (): Promise<productStandardPaginationResponse> => {
//   try {
//   } catch (error) {}
// };
