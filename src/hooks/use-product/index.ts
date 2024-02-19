/* eslint-disable react-hooks/exhaustive-deps */
import { useContext, useEffect, useState } from "react";
import { productContext, CreateProduct } from "@/context/product";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { TypeFetchProducts, TypeProduct } from "@/types/product";

interface Values {
  Create: (data: CreateProduct) => Promise<any>;
  SearchInventoryProducts: (inventory_id: string) => Promise<any>;
  SearchFolderProducts: (folder_id: string) => Promise<any>;
  DeleteFolderProduct: (folder_uuid: string) => Promise<any>;
  DeleteInventoryProduct: (inventory_id: string) => Promise<any>;
  SearchAllProducts: () => Promise<any>;
  Delete: ({ uuid }: { uuid: string }) => Promise<any>;
  creatingProduct: boolean;
}

export const useProduct = () => {
  const context = useContext(productContext) as Values;
  if (!context)
    throw new Error("useProduct must be used within a productContext");
  return context;
};

export const GetFolderProducts = () => {
  const [products, setProducts] = useState<TypeProduct[]>([]);
  const [dataProducts, setDataProducts] = useState<TypeFetchProducts>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { SearchFolderProducts } = useProduct();
  const params: any = useParams();

  const refreshProducts = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    async function fetchFolder() {
      const res = await SearchFolderProducts(params.folder_id);
      setProducts(res.docs);
      setDataProducts(res);
    }
    if (session?.user !== undefined) {
      fetchFolder();
    }
  }, [session?.user?._id, session?.user?.id, refresh, refreshProducts]);

  return { products, dataProducts, refreshProducts };
};

export const GetInventoryProducts = () => {
  const [products, setProducts] = useState<TypeProduct[]>([]);
  const [dataProducts, setDataProducts] = useState<TypeFetchProducts>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { SearchInventoryProducts } = useProduct();
  const params: any = useParams();

  const refreshProducts = () => {
    setRefresh(!refresh);
  };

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
