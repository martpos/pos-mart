import { ReactNode } from "react";

interface Props {
  isValid?: boolean;
  children?: ReactNode;
  error?: ReactNode;
}

export const Validator = ({ children, error, isValid }: Props) =>
  isValid ? children : error;
