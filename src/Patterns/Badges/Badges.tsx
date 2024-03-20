"use client";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Box,
  Clock,
  File,
  Folder,
  History,
  Lock,
  LockOpen,
  Package,
} from "lucide-react";
import { useTheme } from "next-themes";

export interface BadgesType {
  label?: string;
  fact?: string | number;
  icon?:
    | "box"
    | "folder"
    | "file"
    | "history"
    | "lock"
    | "lockOpen"
    | "clock"
    | null
    | undefined;
}

export interface BadgesProps {
  badges?: BadgesType[];
  className?: string;
}

export function Badges(props: BadgesProps) {
  const {
    badges = [
      { label: "Total", fact: 9067 },
      { label: "Likes", fact: 40101 },
    ],
    className,
  } = props;
  const { theme } = useTheme();
  return (
    <section className={`mx-3 py-2 flex items-center ${className}`}>
      <ScrollArea className="w-full">
        <div className="w-full flex gap-2">
          {badges.map(({ label, fact, icon }, i) => {
            return (
              <Badge
                key={i}
                variant={theme === "dark" ? "default" : "secondary"}
                className="w-full text-base h-16 rounded-lg flex flex-col items-start justify-center"
              >
                <div className="flex gap-1 items-center font-normal">
                  {icon === "box" && (
                    <Package strokeWidth={1.5} className="w-4 h-4" />
                  )}
                  {icon === "file" && (
                    <File strokeWidth={1.5} className="w-4 h-4" />
                  )}
                  {icon === "folder" && (
                    <Folder strokeWidth={1.5} className="w-4 h-4" />
                  )}
                  {icon === "history" && (
                    <History strokeWidth={1.5} className="w-4 h-4" />
                  )}
                  {icon === "lock" && (
                    <Lock strokeWidth={1.5} className="w-4 h-4" />
                  )}
                  {icon === "lockOpen" && (
                    <LockOpen strokeWidth={1.5} className="w-4 h-4" />
                  )}
                  {icon === "clock" && (
                    <Clock strokeWidth={1.5} className="w-4 h-4" />
                  )}
                  <span>{label}</span>
                </div>
                <span className="font-normal flex items-center opacity-70">
                  {fact?.toLocaleString()}
                </span>
              </Badge>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
}

interface BadgesSkeletonProps {
  badges?: 0 | 1 | 2;
}

export function BadgesSkeleton({ badges = 0 }: BadgesSkeletonProps) {
  const array = [[0], [0, 0], [0, 0, 0]];
  return (
    <section className={`mx-3 h-24 flex items-center`}>
      <ScrollArea className="w-full">
        <div className="w-full flex gap-1">
          {array[badges].map((i) => {
            return <Skeleton key={i} className="w-full h-16 rounded-lg" />;
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
}
