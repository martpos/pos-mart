import { getDictionary } from "@/utilities/dictionaries";

interface Props {
  params: { lang: string };
}

export default async function Page({ params: { lang } }: Props) {
  const dict = await getDictionary(lang);
  return <button>{dict.products.cart}</button>;
}
