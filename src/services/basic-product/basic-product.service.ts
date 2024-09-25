import { setTokenInterceptor } from '@/interceptors';
import { handleAuthErrors } from '@/interceptors/handle-auth-errors';
import {
  CreateBasicProduct,
  CreateBasicProductsResponse,
  DeleteManyBasicProductsResponse,
  GetManyBasicProductsResponse,
  UpdateBasicProduct,
} from '@/models';
import basicProduct from './basic-product.instance';

basicProduct.interceptors.request.use(setTokenInterceptor);
basicProduct.interceptors.response.use((res) => res, handleAuthErrors);

export const getManyBasicProductsFromAnFolderService = async (
  folder_id: string,
): Promise<GetManyBasicProductsResponse> => {
  const url = `/manyBasicProductsFromAnFolder/${folder_id}`;
  const res = await basicProduct.get(url);
  return res.data;
};

export const deleteManyBasicProductsFromAnFolderService = async (
  folder_id: string,
): Promise<DeleteManyBasicProductsResponse> => {
  const url = `/deleteManyBasicProductsFromAnFolder/${folder_id}`;
  const res = await basicProduct.delete(url);
  return res.data;
};

export const deleteManyBasicProductsFromAnInventoryService = async (
  inventory_id: string,
): Promise<DeleteManyBasicProductsResponse> => {
  const url = `/deleteManyBasicProductsFromAnInventory/${inventory_id}`;
  const res = await basicProduct.delete(url);
  return res.data;
};

export const updateBasicProductService = async (product: UpdateBasicProduct, photo: File | null) => {
  let form = new FormData();

  form.append('inventory_id', product.inventory_id);
  form.append('picture_url', product.picture_url);
  form.append('price', product.price.toString());
  form.append('product_id', product.product_id);
  form.append('picture_id', product.picture_id);
  form.append('folder_id', product.folder_id);
  form.append('name', product.name);

  if (photo) {
    form.append('photo', photo);
  }

  const res = await basicProduct.put('', form, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return res.data;
};

export const createBasicProductService = async (
  product: CreateBasicProduct,
  photo: File | null,
): Promise<CreateBasicProductsResponse> => {
  let form = new FormData();

  form.append('name', product.name);
  form.append('price', product.price.toString());
  form.append('folder_id', product.folder_id);
  form.append('inventory_id', product.inventory_id);
  if (photo) {
    form.append('photo', photo);
  }

  const res = await basicProduct.post('', form, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return res.data;
};

export const deleteBasicProductService = async (product_id: string): Promise<CreateBasicProductsResponse> => {
  const res = await basicProduct.delete(`/${product_id}`);
  return res.data;
};
