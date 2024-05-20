"use client";

import { CreateBasicProduct, CreateBasicProductsResponse } from "@/models";
import { createBasicProductService } from "@/services/basic-product";
import {
  ChangeEvent,
  ReactNode,
  createContext,
  createRef,
  useContext,
  useState,
} from "react";

interface ValuesContext {
  createBasicProduct: (
    product: CreateBasicProduct
  ) => Promise<CreateBasicProductsResponse>;
  uploadImageBasicProduct(): void;
  basicProductImageSrc: string | null;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }) => {
  const [photo, setPhoto] = useState<File | null>(null);
  const [basicProductImageSrc, setBasicProductImageSrc] = useState<
    string | null
  >(null);
  const inputFileRef = createRef<HTMLInputElement>();

  async function createBasicProduct(product: CreateBasicProduct) {
    const data = await createBasicProductService(product, photo);
    setPhoto(null);
    return data;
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
