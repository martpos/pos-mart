import React from "react";
import { Button } from "../ui/button";

interface Props {
  title: string;
  textButton: string;
}

export function SectionDeleted({ title, textButton }: Props) {
  return (
    <div className="px-3 flex flex-col gap-3">
      <h2 className="text-neutral-500">{title}</h2>
      <div>
        <Button variant="destructive">{textButton}</Button>
      </div>
    </div>
  );
}
