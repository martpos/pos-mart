import { TypeProduct } from "../models";

export const types_product: TypeProduct[] = [
  {
    name: "Basic Product",
    description:
      "Create quick products to sell, with the name and price, later you can convert this product to something more detailed",
    examples: ["Cereal boxes", "Diaper packs", "Battery packs"],
    icon: "FastForward",
    status: true,
    slug: "basic-product",
    color:
      "bg-violet-500/40 border-violet-500 dark:bg-violet-700/60 text-violet-500",
  },
  {
    name: "Product box/unit",
    description:
      "Creates products that are sold both in boxes containing multiple units and in individual units",
    examples: ["Cereal boxes", "Diaper packs", "Battery packs"],
    icon: "FileBox",
    status: false,
    slug: "product-box-unit",
    color:
      "bg-amber-500/40 border-amber-500 dark:bg-amber-700/60 text-amber-500",
  },
  {
    name: "Product unit with variants",
    description:
      "Creates products that are sold individually but may vary in characteristics such as size, color, flavor, or design",
    examples: ["T-shirts", "Perfume bottles", "Gift wrapping paper"],
    icon: "Files",
    slug: "product-unit-with-variants",
    status: false,

    color: "bg-blue-500/40 border-blue-500 dark:bg-blue-700/60 text-blue-500",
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
    status: false,
    slug: "bulk-product",
    icon: "Anvil",
    color: "bg-red-500/40 border-red-500 dark:bg-red-700/60 text-red-500",
  },
];
