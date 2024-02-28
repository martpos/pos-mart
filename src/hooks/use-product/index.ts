/* eslint-disable react-hooks/exhaustive-deps */
import { useContext, useEffect, useState } from "react";
import { productContext, CreateProduct } from "@/context/product";
import { useSession } from "next-auth/react";
import { useParams, useSearchParams } from "next/navigation";
import { TypeFetchProducts, TypeProduct } from "@/types/product";

interface TypeSearchFolderProducts {
  folder_uuid: string;
  create_by: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}

interface Values {
  Create: (data: CreateProduct) => Promise<any>;
  SearchInventoryProducts: (inventory_id: string) => Promise<any>;
  SearchFolderProducts: (data: TypeSearchFolderProducts) => Promise<any>;
  DeleteFolderProduct: (folder_uuid: string) => Promise<any>;
  DeleteInventoryProduct: (inventory_id: string) => Promise<any>;
  SearchAllProducts: () => Promise<any>;
  SearchProductQ: (folder_id: string, query: string) => Promise<any>;
  refreshProducts: () => void;
  Delete: ({ uuid }: { uuid: string }) => Promise<any>;
  creatingProduct: boolean;
  refresh: boolean;
}

export const useProduct = () => {
  const context = useContext(productContext) as Values;
  if (!context)
    throw new Error("useProduct must be used within a productContext");
  return context;
};

export const GetFolderProducts = () => {
  const [refresh, setRefresh] = useState(false);
  const [products, setProducts] = useState<TypeProduct[] | undefined>([]);
  const [dataProducts, setDataProducts] = useState<
    TypeFetchProducts | undefined
  >();

  const { folder_id }: any = useParams();
  const SearchParams = useSearchParams();
  const { data: session }: any = useSession();
  const { SearchFolderProducts } = useProduct();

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
      const data = await SearchFolderProducts({
        folder_uuid: folder_id,
        create_by: session?.user?._id ?? session?.user?.id,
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

export const GetInventoryProducts = () => {
  const [products, setProducts] = useState<TypeProduct[]>([]);
  const [dataProducts, setDataProducts] = useState<TypeFetchProducts>();

  const { SearchInventoryProducts, refresh, refreshProducts } = useProduct();
  const { data: session }: any = useSession();
  const params: any = useParams();

  useEffect(() => {
    async function fetchInventory() {
      const res = await SearchInventoryProducts(params.inventory_id);
      setProducts(res.docs);
      setDataProducts(res);
    }
    if (session?.user !== undefined) {
      fetchInventory();
    }
  }, [session?.user?._id, session?.user?.id, refresh]);

  return { products, dataProducts, refreshProducts };
};

export const GetAllProducts = () => {
  const [products, setProducts] = useState<TypeProduct[]>([]);
  const [dataProducts, setDataProducts] = useState<TypeFetchProducts>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { SearchAllProducts } = useProduct();

  const refreshAllProducts = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    async function fetch() {
      const res = await SearchAllProducts();
      setProducts(res.docs);
      setDataProducts(res);
    }
    if (session?.user !== undefined) {
      fetch();
    }
  }, [session?.user?._id, session?.user?.id, refresh]);

  return { products, dataProducts, refreshAllProducts };
};
