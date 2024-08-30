import { TypographyH2 } from '@/components';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { FormCreateBasicProduct } from './form';
import { SelectImagen } from './select-imagen';

export default function PageCreateBasicProduct({ params }: { params: { lang: string; inventory_id: string } }) {
  const url_back = `/${params.lang}/inventory/${params.inventory_id}/create_product`;
  return (
    <div className="w-full flex py-5 flex-col items-center">
      <div className="flex w-full max-w-[700px] gap-5 flex-col">
        <section className="flex w-full flex-col">
          <Link
            className="flex gap-0 text-neutral-500 hover:text-current justify-start transition-all group w-fit items-center"
            href={url_back}
          >
            <ArrowLeft className="icon relative right-0 group-hover:right-1 transition-all" />
            <span className="text-sm">Select Other Product</span>
          </Link>
          <TypographyH2 className="border-b">Create Basic Product</TypographyH2>
        </section>
        <section className="flex max-md:flex-col items-start justify-between gap-5 w-full">
          <SelectImagen />
          <FormCreateBasicProduct />
        </section>
      </div>
    </div>
  );
}
