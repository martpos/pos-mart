import { H2, P } from "@/components";
import { CardAccount, Complete } from "./components";
import { getDictionary } from "@/utilities";

interface Props {
  params: { lang: string };
}

export default async function AccountPage({ params: { lang } }: Props) {
  const dict = await getDictionary(lang);
  return (
    <div className="flex flex-col gap-3">
      <div className="border-b pb-3">
        <H2>{dict.page.account.title}</H2>
        <P className="max-w-[500px]">{dict.page.account.description}</P>
      </div>
      <div className="flex max-lg:flex-col-reverse justify-between gap-5">
        <CardAccount />
        <Complete className="max-xl:hidden" />
      </div>
    </div>
  );
}
