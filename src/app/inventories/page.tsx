import { Suspense } from "react";
import { Validations } from "./desing";

export default function Inventories() {
  return (
    <Suspense fallback={<div></div>}>
      <Validations />
    </Suspense>
  );
}
