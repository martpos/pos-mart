import { getDictionary } from "@/utilities/dictionaries";
import { SelectLang, SelectTheme } from "@/components/selects";
interface Props {
  params: { lang: string };
}

export default async function Page({ params: { lang } }: Props) {
  const dict = await getDictionary(lang);
  return (
    <div>
      <button>{dict.products.cart}</button>
      <SelectLang />
      <SelectTheme />
    </div>
  );
}
