"use client";

import { Loader } from "lucide-react";
import { Button } from ".";

interface PropsAsync {
  fn?: () => Promise<void>;
  runFn?: boolean | undefined | null;
  disabled?: boolean;
  children?: string;
  type?: "submit" | "reset" | "button" | undefined;
  loading?: boolean;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | null
    | undefined;
}

export function ButtonLoaderAsync({
  fn,
  runFn,
  variant,
  disabled,
  children,
  type,
  loading,
}: PropsAsync) {
  return (
    <Button
      type={type}
      variant={variant}
      disabled={disabled}
      className="w-fit max-sm:w-full flex gap-1"
      onClick={async () => {
        if (runFn) {
          fn && (await fn());
        }
      }}
    >
      {loading && <Loader className="w-4 h-4 stroke-[1.5px] animate-spin" />}
      {children}
    </Button>
  );
}

interface Props {
  disabled?: boolean;
  children?: string;
  type?: "submit" | "reset" | "button" | undefined;
  loading?: boolean;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | null
    | undefined;
}

export function ButtonLoader({
  variant,
  disabled,
  children,
  type,
  loading,
}: Props) {
  return (
    <Button
      type={type}
      variant={variant}
      disabled={disabled}
      className="w-fit max-sm:w-full flex gap-1"
    >
      {loading && <Loader className="w-4 h-4 stroke-[1.5px] animate-spin" />}
      {children}
    </Button>
  );
}
