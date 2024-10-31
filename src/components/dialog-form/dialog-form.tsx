'use client';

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
} from '@/ui';
import { TextColor } from 'mart-next';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { DialogFormProps } from './types';
import { Loader } from 'lucide-react';

export function DialogForm(props: DialogFormProps) {
  const {
    form,
    dialog = {
      title: 'Title',
      description: 'Description',
      trigger: <Button>Open</Button>,
      buttons: { closed: 'Cancel', success: 'Save' },
    },
    children,
  } = props;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [isSubmit, setIsSubmit] = useState(false);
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
            setIsSubmit(true);
            await form?.handleSubmit(data);
            setIsSubmit(false);
            reset();
            if (closedButtonRef.current) closedButtonRef.current.click();
          })}
          className="flex flex-col gap-5"
        >
          <div className="flex py-4 flex-col gap-3">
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
                  default_message,
                } = input;

                return (
                  <div key={label} className="flex flex-col gap-1 w-full">
                    {label && (
                      <Label>
                        {label} {required && TextColor('*', 'red')}
                      </Label>
                    )}
                    <Input
                      {...register(key!, {
                        required: options?.required,
                        max: options?.max,
                        min: options?.min,
                        maxLength: options?.maxLength as any,
                        minLength: options?.minLength as any,
                        pattern: options?.pattern as any,
                      })}
                      defaultValue={value}
                      type={type}
                      placeholder={placeholder}
                      className={`${errors[key!] ? 'border-red-500 focus-visible:ring-0' : ''}`}
                    />
                    {errors?.[key!] && (
                      <span className="text-xs h-[10px] w-full text-red-500">
                        {errors[key!]!.message as string}
                      </span>
                    )}
                    {default_message && !errors?.[key!] && (
                      <span className="text-xs h-[10px] text-muted-foreground w-full">
                        {default_message}
                      </span>
                    )}
                  </div>
                );
              })}
          </div>
          {children}
          <div className="flex gap-3 w-full md:justify-end max-md:justify-between">
            <DialogClose className="hidden" ref={closedButtonRef} />
            <DialogClose asChild>
              <Button
                onClick={reset}
                variant="secondary"
                className="w-full flex items-center gap-1"
                type="button"
              >
                {dialog.buttons?.closed ?? 'Cancel'}
              </Button>
            </DialogClose>
            <Button className="w-full flex items-center gap-1" type="submit">
              {isSubmit ? (
                <Loader className="w-5 h-5 animate-spin stroke-1" />
              ) : (
                (dialog?.buttons?.success ?? 'Action')
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
