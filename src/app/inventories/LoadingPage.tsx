import { ActionPanelSkeleton } from "@/components/ActionPanel";
import { NavbarLoading } from "./Navbar";
import { LoadingContent } from "./LoadingContent";

export function LoadingPage() {
  return (
    <div className="flex flex-col gap-3">
      <ActionPanelSkeleton />
      <NavbarLoading />
      <LoadingContent />
    </div>
  );
}
