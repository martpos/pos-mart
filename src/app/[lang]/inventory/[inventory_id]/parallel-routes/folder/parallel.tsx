import { BarFolder, CardsInfo, HeadBoardFolder } from './components';
import { LoaderFolder } from './loader';

export function ParallelFolder() {
  return (
    <LoaderFolder>
      <div className="flex flex-col gap-3">
        <HeadBoardFolder />
        <CardsInfo />
        <BarFolder />
      </div>
    </LoaderFolder>
  );
}
