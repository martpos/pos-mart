"use client";

import { CreateBasicProduct } from "@/models";
import { createBasicProductService } from "@/services/basic-product";
import {
  ChangeEvent,
  ReactNode,
  createContext,
  createRef,
  useContext,
  useState,
} from "react";
import { toast } from "sonner";
import { useManyBasicProductsFolder } from "./many-basic-products-from-an-folder";

interface ValuesContext {
  createBasicProduct: (product: CreateBasicProduct) => Promise<void>;
  uploadImageBasicProduct(): void;
  RemoveImagenBasicProduct(): void;
  basicProductImageSrc: string | null;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }) => {
  const [photo, setPhoto] = useState<File | null>(null);
  const [basicProductImageSrc, setBasicProductImageSrc] = useState<
    string | null
  >(null);
  const inputFileRef = createRef<HTMLInputElement>();
  const { refreshBasicProducts } = useManyBasicProductsFolder();

  function RemoveImagenBasicProduct() {
    setPhoto(null);
    setBasicProductImageSrc(null);
  }

  async function createBasicProduct(product: CreateBasicProduct) {
    toast.promise(createBasicProductService(product, photo), {
      loading: "Creating Basic Product",
      success(data) {
        console.log(data);
        RemoveImagenBasicProduct();
        refreshBasicProducts();
        return data.message;
      },
      error(error) {
        return error.message;
      },
    });
  }

  const selectImage = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files && event.target.files[0];
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBasicProductImageSrc(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
    setPhoto(selectedFile);
  };

  function uploadImageBasicProduct() {
    if (inputFileRef.current) {
      inputFileRef.current.click();
    }
  }

  return (
    <Context.Provider
      value={{
        createBasicProduct,
        uploadImageBasicProduct,
        basicProductImageSrc,
        RemoveImagenBasicProduct,
      }}
    >
      <input
        accept="image/*"
        type="file"
        hidden
        style={{ display: "none" }}
        ref={inputFileRef}
        onChange={selectImage}
      />
      {children}
    </Context.Provider>
  );
};

const useValues = () => {
  const context = useContext(Context);
  if (!context) throw new Error("useValues must be used within a Provider");
  return context;
};

export {
  Provider as ProviderBasicProductsCUD,
  useValues as useBasicProductsCUD,
};
