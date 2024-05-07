import * as Icons from "lucide-react";
import Link from "next/link";
import React from "react";
import clsx from "clsx";
import { Button, H2, H3 } from "@/components";
import { Package, ArrowLeft } from "lucide-react";

export default function CreateProduct({ params }: { params: any }) {
  interface ProductType {
    name: string;
    description: string;
    examples: string[];
    icon: keyof typeof Icons;
    color: string;
  }

  const types_product: ProductType[] = [
    {
      name: "Fast Product",
      description:
        "Create quick products to sell, with the name and price, later you can convert this product to something more detailed",
      examples: ["Cereal boxes", "Diaper packs", "Battery packs"],
      icon: "FastForward",
      color: "violet",
    },
    {
      name: "Product box/unit",
      description:
        "Creates products that are sold both in boxes containing multiple units and in individual units",
      examples: ["Cereal boxes", "Diaper packs", "Battery packs"],
      icon: "FileBox",
      color: "amber",
    },
    {
      name: "Product unit with variants",
      description:
        "Creates products that are sold individually but may vary in characteristics such as size, color, flavor, or design",
      examples: ["T-shirts", "Perfume bottles", "Gift wrapping paper"],
      icon: "Files",
      color: "blue",
    },

    {
      name: "Bulk product",
      description:
        "Creates products that are sold without a pre-established packaging, and customers can buy the desired quantity, usually measured by weight or volume",
      examples: [
        "Nuts (almonds, walnuts, peanuts)",
        "Grains (rice, beans, lentils)",
        "Bulk candies",
      ],
      icon: "Anvil",
      color: "red",
    },
  ];

  return (
    <div className="w-full flex md:pt-5 justify-center">
      <div className="flex flex-col md:items-center gap-5 md:p-5 pt-5 md:border md:bg-muted/50 rounded-md justify-center w-full md:max-w-[600px] lg:max-w-[1000px]">
        <section className="flex flex-col lg:items-start md:w-[500px] lg:w-[700px]">
          <Link
            className="flex gap-0 text-neutral-500 hover:text-current justify-start transition-all group w-fit items-center"
            href={`/${params.lang}/inventory/${params.inventory_id}`}
          >
            <ArrowLeft className="icon relative right-0 group-hover:right-1 transition-all" />
            <span className="text-sm">Folder</span>
          </Link>
          <H2>Create Product</H2>
          <p className="text-neutral-500">
            Create a product of your preference or that fits your business or
            type of product
          </p>
        </section>
        <section className="border flex flex-col overflow-hidden rounded-md md:w-[500px] lg:w-[700px] bg-background">
          {types_product.map(({ name, description, icon, color }, i, arr) => {
            const Icon = Icons[icon] as React.ElementType;

            return (
              <div
                className={clsx("flex items-start justify-between p-5 gap-5", {
                  "border-b": i !== arr.length - 1,
                })}
                key={name}
              >
                <div className="flex md:items-center max-md:flex-col gap-4">
                  <span
                    className={`w-10 h-10 rounded-md border flex items-center justify-center bg-${color}-500/40 border-${color}-500 dark:bg-${color}-700/60`}
                  >
                    <Icon className={`stroke-1 w-5 h-5 text-${color}-500`} />
                  </span>
                  <div>
                    <span className="font-medium">{name}</span>
                    <p className="text-sm text-neutral-500 max-w-[300px] lg:max-w-[500px]">
                      {description}
                    </p>
                  </div>
                </div>
                <Button variant="outline">Create</Button>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}

// "use client";

// import Link from "next/link";
// import { Button, Form, H1, H3, Label, Render } from "@/components";
// import { useDictionary, useFolder, useInventory } from "@/contexts";
// import { useProductMethodsCUD } from "@/contexts/pos/product";
// import { ArrowLeft, Equal, Plus, RefreshCw } from "lucide-react";
// import { InputProps } from "@/components/form";
// import { InputForm } from "@/components/form/input-form";
// import { useForm } from "react-hook-form";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectLabel,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { TextColor } from "mart-next";
// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useFolderProducts } from "@/contexts/pos/product/folder-products.context";

// const inputs: InputProps[] = [
//   {
//     label: "Name",
//     placeholder: "Enter a precise and descriptive name",
//     required: true,
//     name: "name",
//     options: {
//       required: {
//         value: true,
//         message: "Name is required",
//       },
//       maxLength: {
//         value: 25,
//         message: `The maximum character is 25`,
//       },
//     },
//   },
//   {
//     label: "Description",
//     placeholder: "Brief description of your folder",
//     name: "description",
//     required: false,
//     options: {
//       maxLength: {
//         value: 82,
//         message: `The maximum character is 82`,
//       },
//     },
//   },
//   {
//     label: "Code",
//     placeholder: "Bar code of product",
//     name: "code",
//     required: true,
//     options: {
//       required: {
//         value: true,
//         message: "Bar code is required",
//       },
//     },
//   },
//   {
//     label: "Initial Cost",
//     placeholder: "Initial Cost of product",
//     name: "initial_cost",
//     required: false,
//   },
// ];

// export default function CreateProductPage() {
//   const { folder } = useFolder();
//   const { inventory } = useInventory();
//   const { createProduct } = useProductMethodsCUD();
//   const { refreshFolderProducts } = useFolderProducts();
//   const [isSycnPrices, setIsSycnPrices] = useState(false);
//   const [taxe, setTaxe] = useState(0);
//   const {
//     register,
//     formState: { errors: formErrors },
//     watch: watchForm,
//     setValue,
//     handleSubmit,
//   } = useForm();
//   const { push } = useRouter();
//   const { lang } = useDictionary();

//   const calculateFinalPrice = (basePrice: string, taxRate: string): number => {
//     const basePriceAsNumber = parseFloat(basePrice);
//     const taxRateAsNumber = parseFloat(taxRate);
//     const increase = basePriceAsNumber * (taxRateAsNumber / 100);
//     const finalPrice = basePriceAsNumber + increase;

//     return finalPrice;
//   };

//   const { final_price, base_price } = watchForm();

//   useEffect(() => {
//     const price = calculateFinalPrice(base_price, taxe.toString());
//     setIsSycnPrices(!(Number(final_price) === price));
//   }, [final_price, base_price, taxe]);

//   return (
//     <div className="w-full flex justify-center">
//       <div className="w-full flex gap-2 items-start max-md:flex-col">
//         <header className="py-5 z-10 bg-background sticky top-16 h-fit md:max-w-[300px] w-full">
//           <Link
//             className="flex gap-0 text-neutral-500 hover:text-current justify-start transition-all group w-fit items-center"
//             href={`/${lang}/inventory/${inventory?.uuid}`}
//           >
//             <ArrowLeft className="icon relative right-0 group-hover:right-1 transition-all" />
//             <span className="text-sm">Back</span>
//           </Link>
//           <H1 className="break-words max-w-[1000px] w-full text-wrap">
//             Create Product
//           </H1>
//           <p className="text-neutral-500 w-full max-w-[800px]">
//             Every product created here will be saved in the folder{" "}
//             <span className="font-semibold">{folder?.name}</span>
//           </p>
//         </header>
//         <article className="py-5 pb-10 flex flex-col gap-5 w-full">
//           <section className="flex flex-col gap-5 w-full">
//             <div className="max-w-[600px]">
//               <form
//                 onSubmit={handleSubmit(async (data) => {
//                   await createProduct({
//                     inventory_id: inventory?.uuid!,
//                     folder_id: folder?.uuid!,
//                     taxes: taxe,
//                     category: data.category,
//                     base_price: data.base_price,
//                     code: data.code,
//                     description: data.description,
//                     final_price: data.final_price,
//                     initial_cost: data.initial_cost,
//                     name: data.name,
//                     quantity_available: data.quantity_available,
//                   });
//                   refreshFolderProducts();
//                   push(`/${lang}/inventory/${inventory?.uuid}`);
//                 })}
//                 className="flex flex-col gap-3 w-full"
//               >
//                 {inputs.map((props) => {
//                   return (
//                     <InputForm
//                       key={props.name}
//                       register={register}
//                       errors={formErrors}
//                       {...props}
//                     />
//                   );
//                 })}
//                 <div className="flex gap-3 items-center">
//                   <InputForm
//                     register={register}
//                     errors={formErrors}
//                     label="Base Price"
//                     name="base_price"
//                     step="any"
//                     required
//                     type="number"
//                     placeholder="Base Price of Product"
//                     options={{
//                       required: {
//                         value: true,
//                         message: "Base Price is required",
//                       },
//                     }}
//                   />
//                   <span className="w-10 h-10 flex items-center justify-center">
//                     <Render
//                       condition={isSycnPrices}
//                       failed={<Plus className="icon text-neutral-500" />}
//                     >
//                       <RefreshCw
//                         onClick={() => {
//                           const final_price = calculateFinalPrice(
//                             base_price,
//                             taxe.toString()
//                           );
//                           setValue("final_price", final_price!.toString());
//                         }}
//                         className="icon cursor-pointer text-neutral-500 hover:text-current"
//                       />
//                     </Render>
//                   </span>
//                   <div className="flex flex-col gap-1">
//                     <Label>Iva {TextColor("*", "red")}</Label>
//                     <Select
//                       onValueChange={(iva) => {
//                         const base_price = watchForm("base_price");
//                         if (base_price === "") return;
//                         setTaxe(Number(iva));
//                         const final_price = calculateFinalPrice(
//                           base_price,
//                           iva
//                         );
//                         setValue("final_price", final_price!.toString());
//                       }}
//                       defaultValue={taxe.toString()}
//                     >
//                       <SelectTrigger className="w-fit">
//                         <SelectValue placeholder="Iva" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         {[...Array(101).keys()].map((value) => (
//                           <SelectItem key={value} value={value.toString()}>
//                             {value}%
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                     <span className="h-[10px] text-xs opacity-0">iva</span>
//                   </div>
//                   <span className="w-10 h-10 flex items-center justify-center">
//                     <Equal className="icon text-neutral-500" />
//                   </span>
//                   <InputForm
//                     register={register}
//                     errors={formErrors}
//                     label="Final Price"
//                     name="final_price"
//                     step="any"
//                     required
//                     options={{
//                       required: {
//                         value: true,
//                         message: "Final Price is required",
//                       },
//                     }}
//                     type="number"
//                     placeholder="Final Price of Product"
//                   />
//                 </div>
//                 <InputForm
//                   register={register}
//                   errors={formErrors}
//                   label="Quantity Available"
//                   name="quantity_available"
//                   required
//                   options={{
//                     required: {
//                       value: true,
//                       message: "Quantity Available is required",
//                     },
//                   }}
//                   type="number"
//                   placeholder="Quantity Available of product"
//                 />
//                 <Button variant="secondary" className="border w-fit">
//                   Create product
//                 </Button>
//               </form>
//             </div>
//           </section>
//         </article>
//       </div>
//     </div>
//   );
// }
