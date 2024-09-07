import { FormInputs } from '@/components';

export const inputsFolder: FormInputs[] = [
  {
    label: 'Name',
    placeholder: 'Enter a name folder',
    register: 'name',
    default_message: 'Name is required',
    options: {
      required: {
        value: true,
        message: 'Name is required',
      },
      maxLength: {
        value: 25,
        message: `The maximum character is 25`,
      },
    },
  },
];
