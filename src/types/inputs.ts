export type input = "text" | "password" | "email" | "number";

export interface TypeInput {
  title: string;
  required: boolean;
  type: input;
  register: string;
}
