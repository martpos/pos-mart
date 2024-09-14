import { TextHoverEffect } from '@/components/ui/text-hover-effect';
import { Footer } from './_components/footer';
import { Header } from './_components/header';

export default function Layout({
  children,
  params: { lang },
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  return (
    <div>
      <Header />
      {children}
      <div className="flex items-center justify-center">
        <TextHoverEffect text="MART" />
      </div>
      <Footer lang={lang} />
    </div>
  );
}
