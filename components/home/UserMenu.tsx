import Link from "next/link";

export const UserMenu = () => (
  <details className="relative shrink-0">
    <summary className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-neutral-200 px-4 text-sm font-medium hover:shadow-sm focus-visible:outline-2 focus-visible:outline-accent">
      <span aria-hidden="true">☰</span>
      <span>Menú</span>
    </summary>
    <nav aria-label="Menú de usuario" className="absolute right-0 z-20 mt-2 w-40 rounded-lg border border-neutral-200 bg-white p-2 shadow-lg">
      <Link href="/" className="block rounded px-3 py-2 text-sm hover:bg-neutral-100">Inicio</Link>
      <Link href="/catalog" className="block rounded px-3 py-2 text-sm hover:bg-neutral-100">Catálogo</Link>
    </nav>
  </details>
);