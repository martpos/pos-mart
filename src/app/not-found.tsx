import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h2 className="text-5xl font-black tracking-tighter mb-4">Not Found</h2>
      <p className="text-lg text-center px-3 text-gray-700 mb-8">
        {`Sorry, the page you're looking for couldn't be found.`}
      </p>
      <Button asChild>
        <Link href="/">Return Home</Link>
      </Button>
    </div>
  );
}
