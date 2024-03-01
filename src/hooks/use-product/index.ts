/* eslint-disable react-hooks/exhaustive-deps */
import { useContext, useEffect, useState } from "react";
import { productContext, CreateProduct } from "@/context/product";
import { useSession } from "next-auth/react";
import { useParams, useSearchParams } from "next/navigation";
import { TypeFetchProducts, TypeProduct } from "@/types/product";
import { ProductEdit } from "@/endpoint/pos/product";

interface TypeSearchFolderProducts {
  folder_id: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}

interface Values {
  GetProducts: () => Promise<any>;
  GetAProduct: (product_id: string) => Promise<any>;
  GetFolderProducts: (data: TypeSearchFolderProducts) => Promise<any>;
  GetInventoryProducts: (inventory_id: string) => Promise<any>;
  SearchFolderProducts: (folder_id: string, query: string) => Promise<any>;
  SearchInventoryProducts: (
    inventory_id: string,
    query: string
  ) => Promise<any>;
  SearchProducts: (query: string) => Promise<any>;
  CreateProduct: (data: CreateProduct) => Promise<any>;
  UpdateProduct: (data: ProductEdit) => Promise<any>;
  DeleteProduct: ({ uuid }: { uuid: string }) => Promise<any>;
  DeleteFolderProduct: (folder_id: string) => Promise<any>;
  DeleteInventoryProduct: (inventory_id: string) => Promise<any>;
  refreshProducts: () => void;
  creatingProduct: boolean;
  refresh: boolean;
}

export const useProduct = () => {
  const context = useContext(productContext) as Values;
  if (!context)
    throw new Error("useProduct must be used within a productContext");
  return context;
};

export const useGetFolderProducts = () => {
  const [refresh, setRefresh] = useState(false);
  const [products, setProducts] = useState<TypeProduct[] | undefined>([]);
  const [dataProducts, setDataProducts] = useState<
    TypeFetchProducts | undefined
  >();
  const { folder_id }: any = useParams();
  const SearchParams = useSearchParams();
  const { data: session }: any = useSession();
  const { GetFolderProducts } = useProduct();

  const product_page = SearchParams.get("product_page");

  const refreshProducts = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    setDataProducts(undefined);
    setProducts(undefined);
  }, [refresh, product_page]);

  useEffect(() => {
    async function fetchFolder() {
      const data = await GetFolderProducts({
        folder_id: folder_id,
        paginate: {
          page: product_page,
        },
      });
      setProducts(data.docs);
      setDataProducts(data);
    }
    if (session?.user !== undefined) {
      fetchFolder();
    }
  }, [session?.user?._id, session?.user?.id, refresh, product_page]);

  return { products, dataProducts, refreshProducts };
};

export const useGetInventoryProducts = () => {
  const [products, setProducts] = useState<TypeProduct[]>([]);
  const [dataProducts, setDataProducts] = useState<TypeFetchProducts>();
  const { GetInventoryProducts, refresh, refreshProducts } = useProduct();
  const { data: session }: any = useSession();
  const params: any = useParams();

  useEffect(() => {
    async function fetchInventory() {
      const res = await GetInventoryProducts(params.inventory_id);
      setProducts(res.docs);
      setDataProducts(res);
    }
    if (session?.user !== undefined) {
      fetchInventory();
    }
  }, [session?.user?._id, session?.user?.id, refresh]);

  return { products, dataProducts, refreshProducts };
};

export const useGetProducts = () => {
  const [products, setProducts] = useState<TypeProduct[]>([]);
  const [dataProducts, setDataProducts] = useState<TypeFetchProducts>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { GetProducts } = useProduct();

  const refreshAllProducts = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    async function fetch() {
      const res = await GetProducts();
      setProducts(res.docs);
      setDataProducts(res);
    }
    if (session?.user !== undefined) {
      fetch();
    }
  }, [session?.user?._id, session?.user?.id, refresh]);

  return { products, dataProducts, refreshAllProducts };
};

export const useGetAProduct = () => {
  const [product, setProduct] = useState<TypeProduct | undefined>();
  const [refresh, setRefresh] = useState(false);
  const { product_id } = useParams();
  const { GetAProduct } = useProduct();

  const refreshAProduct = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    const fetch = async () => {
      const res = await GetAProduct(String(product_id));
      setProduct(res);
    };
    fetch();
  }, [refresh]);

  return { product, refreshAProduct };
};
