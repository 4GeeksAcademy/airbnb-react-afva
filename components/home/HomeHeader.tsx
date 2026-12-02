import Link from "next/link";
import { SearchBar } from "./SearchBar";
import { UserMenu } from "./UserMenu";

interface HomeHeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
}

export const HomeHeader = ({ query, onQueryChange }: HomeHeaderProps) => (
  <header className="border-b border-neutral-100 bg-white">
    <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-4 px-5 py-5 md:flex-nowrap md:px-10">
      <Link href="/" className="text-xl font-bold text-accent" aria-label="Estancias, inicio">estancias<span aria-hidden="true">.</span></Link>
      <div className="order-3 w-full md:order-none md:flex md:justify-center"><SearchBar value={query} onChange={onQueryChange} /></div>
      <div className="flex items-center gap-4">
        <Link href="/catalog" className="hidden whitespace-nowrap text-sm font-medium hover:text-accent md:block">Explorar catálogo</Link>
        <UserMenu />
      </div>
    </div>
  </header>
);