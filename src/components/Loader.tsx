import { Loader2 } from "lucide-react";

export function Loader() {
  return (
    <div className="h-screen w-full flex flex-col justify-center items-center">
      <Loader2 className="animate-spin opacity-50" />
      <span className="text-center opacity-50 text-sm">Mart</span>
    </div>
  );
}
