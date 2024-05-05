"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components";
import { usePathname } from "next/navigation";
import "../app/[lang]/globals.css";

export function NotFoundPage() {
  const path = usePathname();
  const u = path.split("")[1] || "e";
  const d = path.split("")[2] || "n";
  const lang = u + d;

  return (
    <div className="flex flex-col items-center justify-center min-h-[100vh] gap-2 text-center">
      <Image
        alt="Illustration"
        className="overflow-hidden rounded-lg object-contain object-center"
        height="150"
        src="/logo-mart-square.svg"
        width="150"
      />
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Page Not Found
        </h1>
        <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
          Sorry, we couldnt find the page youre looking for.
        </p>
      </div>
      <Button asChild>
        <Link href={`/${lang}`}>Go Back</Link>
      </Button>
    </div>
  );
}
