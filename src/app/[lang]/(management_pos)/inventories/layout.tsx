import { InitialStoreInventories } from '@/store';

export default function LayoutInventories({ children }: { children: React.ReactNode }) {
  return <InitialStoreInventories>{children}</InitialStoreInventories>;
}
