import { FormInputs } from "@/components";

export const inputsFolder: FormInputs[] = [
  {
    label: "Name",
    placeholder: "Enter a precise and descriptive name",
    register: "name",
    required: true,
    options: {
      required: {
        value: true,
        message: "Name is required",
      },
      maxLength: {
        value: 25,
        message: `The maximum character is 25`,
      },
    },
  },
  {
    label: "Description",
    placeholder: "Brief description of your folder",
    register: "description",
    required: false,
    options: {
      maxLength: {
        value: 82,
        message: `The maximum character is 82`,
      },
    },
  },
];
