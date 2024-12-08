import {
  CreateProductStandard,
  OptionsDocumentResponse,
  OptionsPaginationResponse,
  ResponseProductStandardPagination,
  ResponseProductStandard,
  UpdateProductStandard,
} from '@/models/services';
import { queryString } from '@/utilities';
import { toast } from 'sonner';
import { instanceGateway as instance } from './instances';

const BASE_URL = '/inv/product-standards';

export const createProductStandardService = async (
  product: CreateProductStandard,
  options?: OptionsDocumentResponse,
  callback?: (data: ResponseProductStandard) => void,
): Promise<void> => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);

  const form = new FormData();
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

  if (product.main_image) {
    form.append('main_image', product.main_image);
  }

  if (product.additional_images) {
    product.additional_images.forEach((file) => {
      form.append(`additional_images`, file);
    });
  }

  const promise = instance.post<ResponseProductStandard>(`${BASE_URL}/${query}`, form, {
    headers: {
      'content-Type': 'multipart/form-data',
    },
  });

  toast.promise(promise, {
    loading: 'Creating Product Standard',
    success: (res) => {
      if (callback) {
        callback(res?.data);
      }
      return res?.data?.message || 'Product Standard created successfully';
    },
    error: (err) => {
      if (callback) {
        callback(err?.response?.data);
      }
      return err?.response?.data?.message || 'Error creating Product Standard';
    },
  });
};

export const getProductsStandardByFolderService = async (
  folder_id: string,
  options?: OptionsPaginationResponse,
  callback?: (data: ResponseProductStandardPagination) => void,
): Promise<ResponseProductStandardPagination> => {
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
    const res = await instance.get<ResponseProductStandardPagination>(
      `${BASE_URL}/folder/${folder_id}?${query}`,
    );
    if (callback) {
      callback(res?.data);
    }
    return {
      ...res?.data,
    };
  } catch (err: any) {
    if (callback) {
      callback(err?.response?.data);
    }
    return err?.response?.data;
  }
};

export const getProductsStandardFromMultipleInventories = async (
  inventories_id: string[] | undefined,
  options?: OptionsPaginationResponse,
  callback?: (data: ResponseProductStandardPagination) => void,
): Promise<ResponseProductStandardPagination> => {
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
    const res = await instance.get<ResponseProductStandardPagination>(
      `${BASE_URL}/multipleInventories?${query}`,
    );
    if (callback) {
      callback(res?.data);
    }
    return res?.data;
  } catch (err: any) {
    if (callback) {
      callback(err?.response?.data);
    }
    return err?.response?.data;
  }
};

export const updateProductStandardService = async (
  product_id: string,
  product: UpdateProductStandard,

  options?: OptionsDocumentResponse,
  callback?: (data: ResponseProductStandard) => void,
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

  const promise = instance.put<ResponseProductStandard>(
    `${BASE_URL}/product/${product_id}${query}`,
    form,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
    },
  );

  toast.promise(promise, {
    loading: 'Updating Product Standard',
    success: (res) => {
      if (callback) {
        callback(res?.data);
      }
      return res?.data?.message;
    },
    error: (err) => {
      if (callback) {
        callback(err?.response?.data);
      }
      return err?.response?.data?.message || 'Error updating Product';
    },
  });
};

export const deleteProductStandardService = async (
  product_id: string,
  options?: OptionsDocumentResponse,
  callback?: (data: ResponseProductStandard) => void,
): Promise<void> => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || 'message' },
  ]);
  toast.promise(instance.delete<ResponseProductStandard>(`${BASE_URL}/${product_id}${query}`), {
    loading: 'Deleting Product, Please Wait...',
    success(res) {
      if (callback) {
        callback(res?.data);
      }
      return res.data.message;
    },
    error(err) {
      if (callback) {
        callback(err?.response?.data);
      }
      return err?.response?.data.message || 'Error deleting Product';
    },
  });
};

export const getProductStandardService = async (
  product_id: string,
  options?: OptionsDocumentResponse,
): Promise<ResponseProductStandard> => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);

  try {
    const res = await instance.get<ResponseProductStandard>(
      `${BASE_URL}/product/${product_id}${query}`,
    );
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};
