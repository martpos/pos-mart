'use client';

import { useUploadImage } from '@/hooks';
import { CreateBasicProduct } from '@/models';
import {
  createBasicProductService,
  deleteBasicProductService,
  deleteManyBasicProductsFromAnFolderService,
} from '@/services/basic-product';
import { ReactNode, createContext, useState } from 'react';
import { toast } from 'sonner';
import { useBasicProductsFolder } from '@/hooks';

interface Values {
  createBasicProduct: (product: CreateBasicProduct, { loading, success, error }: ToastMessage) => Promise<void>;
  uploadImageBasicProduct: () => void;
  removeImageBasicProduct: () => void;
  deleteAllBasicProductsFromFolder: (folder_id: string) => Promise<void>;
  deleteBasicProduct: (product_id: string, callback?: () => void | undefined) => Promise<void>;
  basicProductImageSrc: string | null;
  isDeletingAllBasicProducts: boolean;
  isCreatingBasicProduct: boolean;
}

export const BasicProductActionsContext = createContext<Values | null>(null);

interface ToastMessage {
  loading?: string;
  success?: string;
  error?: string;
}

export const BasicProductActionsProvider = ({ children }: { children: ReactNode }) => {
  const [isDeletingAllBasicProducts, setIsDeletingAllBasicProducts] = useState(false);
  const [isDeletingBasicProduct, setIsDeletingBasicProduct] = useState(false);
  const [isCreatingBasicProduct, setIsCreatingBasicProduct] = useState(false);
  const { refreshBasicProducts } = useBasicProductsFolder();
  const { inputSelector, imageSrc, photo, removeImage, uploadImage } = useUploadImage();

  const createBasicProduct = async (product: CreateBasicProduct, { loading, success, error }: ToastMessage) => {
    if (isCreatingBasicProduct) {
      toast.info('A product is being created, please wait.');
      return;
    }

    setIsCreatingBasicProduct(true);

    toast.promise(createBasicProductService(product, photo), {
      loading: loading ?? 'Creating Basic Product',
      success(data) {
        removeImage();
        refreshBasicProducts();
        return success ?? data.message;
      },
      error(err) {
        return error ?? err.message;
      },
      finally() {
        setIsCreatingBasicProduct(false);
      },
    });
  };

  const deleteBasicProduct = async (product_id: string, callback?: () => void | undefined) => {
    if (isDeletingBasicProduct) {
      toast.info('A product is being removed, please wait.');
      return;
    }
    setIsDeletingBasicProduct(true);
    toast.promise(deleteBasicProductService(product_id), {
      loading: 'Deleting Basic Product, please wait...',
      success(data) {
        if (callback) {
          callback();
        }
        return data.message;
      },
      error() {
        return 'Error Deleting Basic Product';
      },
      finally() {
        setIsDeletingBasicProduct(false);
      },
    });
  };

  const deleteAllBasicProductsFromFolder = async (folder_id: string) => {
    if (isDeletingAllBasicProducts || isCreatingBasicProduct) {
      toast.info('Please wait, a process is already running');
      return;
    }

    setIsDeletingAllBasicProducts(true);

    toast.promise(deleteManyBasicProductsFromAnFolderService(folder_id), {
      loading: 'Removed all basic products, please wait',
      success(data) {
        setIsDeletingAllBasicProducts(false);
        refreshBasicProducts();
        return data.message;
      },
      error() {
        setIsDeletingAllBasicProducts(false);
        return 'Error removing basic products';
      },
    });
  };

  return (
    <BasicProductActionsContext.Provider
      value={{
        createBasicProduct,
        deleteBasicProduct,
        uploadImageBasicProduct: uploadImage,
        removeImageBasicProduct: removeImage,
        deleteAllBasicProductsFromFolder,
        isDeletingAllBasicProducts,
        isCreatingBasicProduct,
        basicProductImageSrc: imageSrc,
      }}
    >
      {inputSelector}
      {children}
    </BasicProductActionsContext.Provider>
  );
};
