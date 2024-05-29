'use client';

import { useUploadImage } from '@/hooks';
import { CreateBasicProduct, UpdateBasicProduct } from '@/models';
import {
  createBasicProductService,
  deleteBasicProductService,
  deleteManyBasicProductsFromAnFolderService,
  updateBasicProductService,
} from '@/services/basic-product';
import { ReactNode, createContext, useState } from 'react';
import { toast } from 'sonner';
import { useBasicProductsFolder } from '@/hooks';

interface Values {
  createBasicProduct: (product: CreateBasicProduct, isDuplicate?: boolean) => void;
  uploadImageBasicProduct: (event: any) => void;
  removeImageBasicProduct: () => void;
  deleteAllBasicProductsFromFolder: (folder_id: string) => Promise<void>;
  deleteBasicProduct: (product_id: string, callback?: () => void | undefined) => Promise<void>;
  updateBasicProduct: (product: UpdateBasicProduct, callback?: () => void | undefined) => Promise<void>;
  basicProductImageSrc: string | null;
  isDeletingAllBasicProducts: boolean;
  isCreatingBasicProduct: boolean;
  imageSrcUpdate: string | null;
  uploadImageUpdate: (event: any) => void;
  removeImageUpdate: () => void;
}

export const BasicProductActionsContext = createContext<Values | null>(null);

export const BasicProductActionsProvider = ({ children }: { children: ReactNode }) => {
  const [isDeletingAllBasicProducts, setIsDeletingAllBasicProducts] = useState(false);
  const [isDeletingBasicProduct, setIsDeletingBasicProduct] = useState(false);
  const [isCreatingBasicProduct, setIsCreatingBasicProduct] = useState(false);
  const { refreshDataBasicProducts } = useBasicProductsFolder();
  const { inputSelector, imageSrc, photo, removeImage, uploadImage } = useUploadImage();
  const {
    inputSelector: inputSelectorUpdate,
    imageSrc: imageSrcUpdate,
    photo: photoUpdate,
    uploadImage: uploadImageUpdate,
    removeImage: removeImageUpdate,
  } = useUploadImage();

  const createBasicProduct = (product: CreateBasicProduct, isDuplicate?: boolean) => {
    const actionMessage = isDuplicate ? 'Duplicating product...' : 'Creating Basic Product';

    if (isCreatingBasicProduct) {
      toast.info(`A product is being ${actionMessage.toLowerCase()}, please wait.`);
      return;
    }

    setIsCreatingBasicProduct(true);

    toast.promise(createBasicProductService(product, photo), {
      loading: actionMessage,
      success(data) {
        removeImage();
        refreshDataBasicProducts();
        const successMessage = isDuplicate ? 'Product duplicated successfully!' : data.message;
        return successMessage;
      },
      error(err) {
        const errorMessage = isDuplicate ? 'Error duplicating product' : err.message;
        return errorMessage;
      },
      finally() {
        setIsCreatingBasicProduct(false);
      },
    });
  };

  const updateBasicProduct = async (product: UpdateBasicProduct, callback?: () => void | undefined) => {
    toast.promise(updateBasicProductService(product, photoUpdate), {
      loading: 'Editing Basic Product, please wait...',
      success: () => {
        if (callback) {
          callback();
        }
        return 'Basic Product has been updated';
      },
      error: 'Error updating Basic Product',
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
        refreshDataBasicProducts();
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
        uploadImageUpdate,
        imageSrcUpdate,
        isDeletingAllBasicProducts,
        isCreatingBasicProduct,
        basicProductImageSrc: imageSrc,
        updateBasicProduct,
        removeImageUpdate,
      }}
    >
      {inputSelector}
      {inputSelectorUpdate}
      {children}
    </BasicProductActionsContext.Provider>
  );
};
