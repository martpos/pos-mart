import { Header } from './_components/header';

export default async function LayoutInventoryID({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Header />
      <section>{children}</section>
    </div>
  );
}
