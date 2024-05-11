"use client";

import Link from "next/link";
import { H2, Render } from "@/components";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { LoadingFolder } from "../components";
import { useOpenFolder } from "../context";
import {
  CardTypeProduct,
  DescriptionHeaderCreateProduct,
  SelectFolderButton,
} from "./components";
import { types_product } from "./data";

interface Props {
  params: {
    inventory_id: string;
    lang: string;
  };
}

export default function CreateProduct({ params }: Props) {
  const { isOpen } = useOpenFolder();
  const { push } = useRouter();
  const url_back = `/${params.lang}/inventory/${params.inventory_id}`;

  return (
    <Render
      condition={isOpen}
      dependencies={[isOpen]}
      fn={() => {
        if (!isOpen) {
          push(url_back);
        }
      }}
    >
      <LoadingFolder>
        <div className="w-full flex md:py-5 pb-5 justify-center">
          <div className="flex flex-col md:items-center gap-5 md:p-5 py-5 lg:border lg:bg-muted/50 rounded-md md:justify-center w-full md:max-w-[600px] lg:max-w-[1000px]">
            <section className="flex flex-col lg:items-start md:w-[500px] lg:w-[700px]">
              <Link
                className="flex gap-0 text-neutral-500 hover:text-current justify-start transition-all group w-fit items-center"
                href={url_back}
              >
                <ArrowLeft className="icon relative right-0 group-hover:right-1 transition-all" />
                <span className="text-sm">Folder</span>
              </Link>
              <H2>Create Product</H2>
              <DescriptionHeaderCreateProduct />
            </section>
            <SelectFolderButton />
            <section className="flex flex-col md:w-[500px] pb-5 lg:w-[700px]">
              {types_product.map((product, i, arr) => (
                <CardTypeProduct
                  key={product.name}
                  types_product={product}
                  index={i}
                  array={arr}
                />
              ))}
            </section>
          </div>
        </div>
      </LoadingFolder>
    </Render>
  );
}
