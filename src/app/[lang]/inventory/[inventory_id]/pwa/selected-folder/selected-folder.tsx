import { BarFolder } from "./bar-folder";
import { HeadBoardFolder } from "./headboard-folder";

export function SelectedFolder() {
  return (
    <div className="flex flex-col gap-3">
      <HeadBoardFolder />
      <BarFolder />
    </div>
  );
}
