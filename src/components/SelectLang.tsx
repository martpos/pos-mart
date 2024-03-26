"use client";

import { useRouter } from "next/navigation";

export function SelectLang({ lang }: { lang: string }) {
  const router = useRouter();
  return (
    <select
      value={lang}
      onChange={(e) => {
        router.replace(`/${e.target.value}`);
      }}
    >
      <option value="en">English</option>
      <option value="es">Español</option>
    </select>
  );
}
