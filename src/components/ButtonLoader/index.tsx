import { Loader2 } from "lucide-react";
import { Button } from "../ui/button";

interface ButtonLoaderProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading: boolean;
  baseText: string;
  loadingText: string;
}

export function ButtonLoader({
  isLoading = true,
  baseText = "Text",
  loadingText = "Loading...",
  ...props
}: ButtonLoaderProps) {
  return (
    <Button disabled={isLoading} {...props}>
      <>
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {isLoading ? loadingText : baseText}
      </>
    </Button>
  );
}
