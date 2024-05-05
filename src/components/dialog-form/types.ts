import { HTMLInputTypeAttribute, ReactNode } from "react";
import type { Message, ValidationRule } from "react-hook-form";

export interface DialogFormProps {
  dialog?: {
    title?: string;
    trigger?: ReactNode;
    description?: string;
    buttons?: {
      closed?: ReactNode;
      success?: ReactNode;
    };
  };
  children?: ReactNode;
  form?: {
    inputs?: FormInputs[];
    handleSubmit: (data: any) => Promise<void> | void;
  };
}

export interface FormInputs {
  label?: string;
  type?: HTMLInputTypeAttribute | undefined;
  register?: string;
  placeholder?: string;
  required?: boolean;
  value?: string;
  default_message?: string;
  options?: {
    required?: Message | ValidationRule<boolean>;
    min?: ValidationRule<number | string>;
    max?: ValidationRule<number | string>;
    maxLength?: ValidationRule<number | string>;
    minLength?: ValidationRule<number | string>;
    pattern?: ValidationRule;
  };
}
