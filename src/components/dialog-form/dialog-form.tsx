"use client";

import { TextColor } from "mart-next";
import { Message, ValidationRule, useForm } from "react-hook-form";
import { useEffect, useRef } from "react";
import { DialogFormProps } from "./types";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "@/components";

export function DialogForm(props: DialogFormProps) {
  const {
    form,
    dialog = {
      title: "Title",
      description: "Description",
      trigger: <Button>Open</Button>,
      buttons: { closed: "Close", success: "Submit" },
    },
    children,
  } = props;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const closedButtonRef = useRef<HTMLButtonElement | null>(null);

  return (
    <Dialog>
      <DialogTrigger asChild>{dialog.trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{dialog.title}</DialogTitle>
          <DialogDescription>{dialog.description}</DialogDescription>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(async (data) => {
            form?.handleSubmit(data);
            reset();
            if (closedButtonRef.current) closedButtonRef.current.click();
          })}
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-3">
            {form?.inputs &&
              form?.inputs.map((input) => {
                const {
                  label,
                  options,
                  placeholder,
                  register: key,
                  required,
                  type,
                  value,
                } = input;

                return (
                  <div key={label} className="flex flex-col gap-1 w-full">
                    <Label>
                      {label} {required && TextColor("*", "red")}
                    </Label>
                    <Input
                      {...register(key!, {
                        required: options?.required,
                        max: options?.max,
                        min: options?.min,
                        maxLength: options?.maxLength as any,
                        minLength: options?.minLength as any,
                        pattern: options?.pattern as any,
                      })}
                      type={type}
                      placeholder={placeholder}
                      className={`${errors[key!] ? "border-red-500 focus-visible:ring-0" : ""}`}
                    />
                    <span className="text-xs h-[10px] w-full text-red-500">
                      {errors?.[key!] && (errors[key!]!.message as string)}
                    </span>
                  </div>
                );
              })}
          </div>
          {children}
          <div className="flex gap-3 w-full justify-between">
            <DialogClose ref={closedButtonRef} asChild>
              <Button
                onClick={reset}
                className="w-full"
                type="button"
                variant="outline"
              >
                {dialog?.buttons?.closed}
              </Button>
            </DialogClose>
            <Button className="w-full flex items-center gap-1" type="submit">
              {dialog?.buttons?.success}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
