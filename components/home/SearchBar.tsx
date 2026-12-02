interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar = ({ value, onChange }: SearchBarProps) => (
  <div className="relative w-full md:max-w-md">
    <label htmlFor="home-search" className="sr-only">Buscar alojamientos</label>
    <span aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl">⌕</span>
    <input
      id="home-search"
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Busca un destino o alojamiento"
      className="h-12 w-full rounded-full border border-neutral-200 bg-white pl-11 pr-4 text-sm shadow-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
    />
  </div>
);