"use client";

import { useRouter } from "next/navigation";

interface Props {
  lang: string;
  path?: string;
}

export function SelectLang({ lang, path }: Props) {
  const router = useRouter();

  return (
    <select
      value={lang}
      onChange={(e) => {
        const value = e.target.value;
        router.replace(`/${value}/${path || ""}`);
      }}
    >
      <option value="en">English</option>
      <option value="es">Español</option>
    </select>
  );
}
