import { TypographyH3 } from "@/components";
import { CardAccount, Complete } from "./components";

export default function AccountPage() {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <TypographyH3 className="sticky top-20">Account</TypographyH3>
      </div>
      <div className="flex max-lg:flex-col-reverse justify-between gap-5">
        <CardAccount />
        <Complete className="max-xl:hidden" />
      </div>
    </div>
  );
}
