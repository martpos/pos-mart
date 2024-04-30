/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { TextColor } from "mart-next";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { Button, Input, Label, Render } from "@/components";
import { PropsForm } from "./types";
import { Loader2 } from "lucide-react";
import clsx from "clsx";

export function Form({
  fnSubmit,

  inputs,
  effect,
  button_submit = {
    text: "Submit",
  },
  config = {
    reset_form_on_submission: false,
  },
}: PropsForm) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm();
  const [isSubmit, setIsSubmit] = useState(false);
  const [fields, setFields] = useState(
    inputs?.map(({ value, register }) => {
      return {
        value,
        register,
      };
    })
  );

  useEffect(() => {
    setFields(
      inputs?.map(({ value, register }) => {
        return {
          value,
          register,
        };
      })
    );
  }, [inputs]);

  useEffect(() => {
    function setDefaultsValues() {
      if (fields) {
        return fields.map(({ value, register }) => {
          return setValue(register!, value);
        });
      }
    }
    setDefaultsValues();
  }, [inputs, fields, effect]);

  return (
    <form
      onSubmit={handleSubmit(async (data) => {
        setIsSubmit(true);
        setFields(
          fields?.map(({ register }) => {
            return {
              register,
              value: data[register!],
            };
          })
        );
        if (fnSubmit) {
          await fnSubmit(data);
        }
        if (config.reset_form_on_submission) {
          reset();
        }
        setIsSubmit(false);
      })}
      className="flex flex-col gap-5"
    >
      <Render condition={inputs !== undefined}>
        <div className="flex flex-col gap-3">
          {inputs &&
            inputs.map((input) => {
              const {
                label,
                options,
                placeholder,
                register: key,
                required,
                default_message,
                type,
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
                    className={clsx({
                      "border-red-500 focus-visible:ring-0": errors?.[key!],
                    })}
                  />

                  <span
                    className={clsx("text-xs h-[10px] w-full", {
                      "text-red-500": errors?.[key!],
                      "text-neutral-500": !errors?.[key!],
                    })}
                  >
                    {errors?.[key!]
                      ? (errors[key!]!.message as string)
                      : default_message}
                  </span>
                </div>
              );
            })}
        </div>
      </Render>
      <div className="flex gap-3 w-full justify-between">
        <Button
          disabled={isSubmit}
          variant={button_submit.variant}
          className={clsx("flex items-center gap-1", button_submit.cn)}
          type="submit"
        >
          <Render condition={isSubmit}>
            <Loader2 className="icon animate-spin" />
          </Render>
          {button_submit.text}
        </Button>
      </div>
    </form>
  );
}
