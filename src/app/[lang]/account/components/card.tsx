import { Card, CardContent } from "@/components";
import {
  FullName,
  Country,
  Username,
  ImageAccount,
  Genre,
  Email,
  Privacy,
} from "./content";

export function CardAccount() {
  return (
    <Card className="shadow-none w-full bg-transparent border-none">
      <CardContent className="px-0 py-0 flex flex-col gap-5">
        <ImageAccount />
        <FullName />
        <Email />
        <Genre />
        <Username />
        <Country />
        <Privacy />
      </CardContent>
    </Card>
  );
}
