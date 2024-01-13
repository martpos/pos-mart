import { TypeInput } from "@/types";

export const Inputs: TypeInput[][] = [
  [{ title: "Name", register: "name", required: true, type: "text" }],
  [
    {
      title: "Description",
      register: "description",
      required: false,
      type: "text",
    },
  ],
];
