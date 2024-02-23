export type TypeInput = "text" | "password" | "email" | "number";

export interface Input {
  title: string;
  required: boolean;
  type: TypeInput;
  register: string;
}

export const InputProducts: Input[][] = [
  [
    { title: "Name", register: "name", required: true, type: "text" },
    { title: "Code", register: "code", required: true, type: "text" },
  ],
  [
    {
      title: "Description",
      register: "description",
      required: false,
      type: "text",
    },
  ],
  [
    {
      title: "Category",
      register: "category",
      required: false,
      type: "text",
    },
  ],
  [
    {
      title: "Quantity",
      register: "quantity",
      required: true,
      type: "number",
    },
    {
      title: "Initial cost",
      register: "initial_cost",
      required: true,
      type: "number",
    },
    {
      title: "Base price",
      register: "base_price",
      required: true,
      type: "number",
    },
  ],
  [
    {
      title: "Taxes",
      register: "taxes",
      required: true,
      type: "text",
    },
    {
      title: "Final price",
      register: "final_price",
      required: true,
      type: "number",
    },
  ],
];
