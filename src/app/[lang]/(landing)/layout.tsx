import { Header } from './_components/header';

export default function Layout({ children }: { children: React.ReactNode; params: { lang: string } }) {
  return (
    <div>
      <Header />
      {children}
    </div>
  );
}
