import { BarFolder } from "./bar-folder";
import { CardsInfo } from "./cards-info";
import { HeadBoardFolder } from "./headboard-folder";

export function SelectedFolder() {
  return (
    <div className="flex flex-col gap-3">
      <HeadBoardFolder />
      <CardsInfo />
      <BarFolder />
    </div>
  );
}
