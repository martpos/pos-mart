import { Counter } from "mart-next";
import { Progress } from "./ui";

interface Props {
  name: string;
  value: number;
  description: string | number;
  progress: number;
}

export function DataCard({ name, description, progress, value }: Props) {
  return (
    <div className="border w-[200px] min-w-[150px] p-3 rounded-md bg-background">
      <span className="text-base text-muted-foreground">{name}</span>
      <p className="text-3xl h-8 font-bold tracking-tighter">
        <Counter value={value} />
      </p>
      <span className="text-xs text-muted-foreground">{description}</span>
      <div className="flex gap-1 items-center">
        <Progress value={progress >= 100 ? 100 : progress} />
        <span className="text-xs text-muted-foreground">
          {progress.toFixed()}%
        </span>
      </div>
    </div>
  );
}
