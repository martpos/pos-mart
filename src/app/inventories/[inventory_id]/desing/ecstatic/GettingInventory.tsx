import {
  BadgesSkeleton,
  HeaderSkeleton,
  InfoBox,
  NavigationSkeleton,
  PaginationSkeleton,
} from "@/Patterns";

export function GettingInventory() {
  return (
    <>
      <HeaderSkeleton />
      <NavigationSkeleton />
      <BadgesSkeleton />
      <PaginationSkeleton />
      <InfoBox loading>Getting inventory. Please wait</InfoBox>
    </>
  );
}
