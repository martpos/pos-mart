/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { GetAFolder } from "@/hooks";
import { LayoutPage } from "@/components/LayoutPage";
import { ComponentValidator } from "@/components/ComponentValidator";
import { Loading } from "./Loading";
import { Base } from "./Base";

export default function Page() {
  const { folder } = GetAFolder();
  return (
    <LayoutPage>
      <ComponentValidator
        condition={folder !== undefined}
        elementCheck={<Base />}
        elementFaild={<Loading />}
      />
    </LayoutPage>
  );
}
