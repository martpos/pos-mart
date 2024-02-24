import { Suspense } from "react";
import { Inventories } from "./Inventories";
import { LoadingPage } from "./LoadingPage";

export default function page() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <Inventories />;
    </Suspense>
  );
}
