import { handleAuthErrors, setTokenInterceptor } from '@/interceptors';
import {
  CreateProductStandardType,
  EditProductStandardType,
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  productStandardDocumentResponse,
  productStandardPaginationResponse,
} from '@/models';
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
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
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

  const temporary_discount = product.temporary_discount
    ? {
        discount_amount: product.temporary_discount.discount_amount,
        expiration_date: product.temporary_discount.expiration_date,
      }
    : null;
  if (temporary_discount) {
    form.append('temporary_discount', JSON.stringify(temporary_discount));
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

  const promise = instance.post<productStandardDocumentResponse>(`/${query}`, form, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  toast.promise(promise, {
    loading: 'Creating Product Standard',
    success: (res) => {
      callback && callback(res?.data);
      return res?.data?.message;
    },
    error: (err) => {
      callback && callback(err?.response?.data);
      return err?.response?.data?.message;
    },
  });
};

export const getProductsStandardByFolderService = async (
  folder_id: string,
  options?: OptionsPaginationResponse,
  callback?: (data: productStandardPaginationResponse) => void,
): Promise<productStandardPaginationResponse> => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
    { name: 'search', value: options?.search || undefined },
    { name: 'sort', value: options?.sort || undefined },
    { name: 'limit', value: options?.limit || undefined },
    { name: 'page', value: options?.page || undefined },
  ]);

  try {
    const res = await instance.get<productStandardPaginationResponse>(
      `/folder/${folder_id}?${query}`,
    );
    callback && callback(res?.data);
    return res?.data;
  } catch (error: any) {
    callback && callback(error?.response?.data);
    return error?.response?.data;
  }
};
export const getProductsStandardFromMultipleInventories = async (
  inventories_id: string[] | undefined,
  options?: OptionsPaginationResponse,
  callback?: (data: productStandardPaginationResponse) => void,
): Promise<productStandardPaginationResponse> => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
    { name: 'search', value: options?.search || undefined },
    { name: 'sort', value: options?.sort || undefined },
    { name: 'limit', value: options?.limit || undefined },
    { name: 'page', value: options?.page || undefined },
    { name: 'inventories_id', value: inventories_id?.join(',') || undefined },
  ]);

  try {
    const res = await instance.get<productStandardPaginationResponse>(
      `/multipleInventories?${query}`,
    );
    callback && callback(res?.data);
    return res?.data;
  } catch (error: any) {
    callback && callback(error?.response?.data);
    return error?.response?.data;
  }
};

export const updateProductStandardService = async (
  product_id: string,
  product: EditProductStandardType,

  options?: OptionsDocumentResponse,
  callback?: (data: productStandardDocumentResponse) => void,
): Promise<void> => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);

  const form = new FormData();

  form.append('name', product.name);
  form.append('description', product.description);
  form.append('initial_price', product.initial_price.toString());
  form.append('final_price', product.final_price.toString());
  form.append('iva', product.iva.toString());
  form.append('available_quantity', product.available_quantity.toString());
  form.append('low_stock_threshold', product.low_stock_threshold.toString());
  form.append('barcode', product.barcode);
  form.append('additional_fees', product.additional_fees.toString());
  form.append('category', product.category);

  if (product.main_image) {
    const main_image = {
      main_image_id: product.main_image.main_image_id,
      type_action_image: product.main_image.type_action_image,
    };

    form.append('main_image', JSON.stringify(main_image));

    if (product.main_image.main_image_file) {
      form.append('main_image_file', product.main_image.main_image_file);
    }
  }

  const temporary_discount = product.temporary_discount
    ? {
        discount_amount: product.temporary_discount.discount_amount,
        expiration_date: product.temporary_discount.expiration_date,
      }
    : null;
  if (temporary_discount) {
    form.append('temporary_discount', JSON.stringify(temporary_discount));
  }

  const promise = instance.put<productStandardDocumentResponse>(
    `/product/${product_id}${query}`,
    form,
    { headers: { 'Content-Type': 'multipart/form-data' } },
  );

  toast.promise(promise, {
    loading: 'Updating Product Standard',
    success: (res) => {
      callback && callback(res?.data);
      return res?.data?.message;
    },
    error: (err) => {
      callback && callback(err?.response?.data);
      return err?.response?.data?.message;
    },
  });
};

export const deleteProductStandardService = async (
  product_id: string,
  options?: OptionsDocumentResponse,
  callback?: (data: productStandardDocumentResponse) => void,
): Promise<void> => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || 'message' },
  ]);
  toast.promise(instance.delete<productStandardDocumentResponse>(`/${product_id}${query}`), {
    loading: 'Deleting Product, Please Wait...',
    success(res) {
      callback && callback(res.data);
      return res.data.message;
    },
    error(res) {
      callback && callback(res.data);
      return res.data.message;
    },
  });
};

export const getProductStandardService = async (
  product_id: string,
  options?: OptionsDocumentResponse,
): Promise<productStandardDocumentResponse> => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);

  try {
    const res = await instance.get<productStandardDocumentResponse>(
      `/product/${product_id}${query}`,
    );
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};

// export const getProductsStandardByInventoryService = async (): Promise<productStandardPaginationResponse> => {
//   try {
//   } catch (error: any) {
//     return error.response.data;
//   }
// };
