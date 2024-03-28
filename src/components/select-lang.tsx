"use client";

import { useParams, useRouter } from "next/navigation";
import { ChangeEvent, useTransition } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { defaultLocale } from "@/middleware";

export function SelectLang() {
  const [isPending, startTransition] = useTransition();
  const { replace } = useRouter();
  const { lang } = useParams();

  const onSelectChange = (e: string) => {
    const nextLocale = e;
    startTransition(() => {
      replace(`/${nextLocale}`);
    });
  };
  return (
    <Select
      defaultValue={lang.toString() || defaultLocale}
      onValueChange={onSelectChange}
      disabled={isPending}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Language" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Language</SelectLabel>
          <SelectSeparator />
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="es">Español</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>

    // <label className="border-2 rounded">
    //   <p className="sr-only">change language</p>
    //   <select
    //     className="bg-transparent py-2"
    //     onChange={onSelectChange}
    //     disabled={isPending}
    //     defaultValue={lang}
    //   >
    //     <option value="en">English</option>
    //     <option value="es">Español</option>
    //   </select>
    // </label>
  );
}
