import { Suspense } from "react";
import { Inventories } from "./Inventories";

export default function page() {
  return (
    <Suspense fallback={<div></div>}>
      <Inventories />
    </Suspense>
  );
}
