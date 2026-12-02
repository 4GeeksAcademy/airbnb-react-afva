interface PriceSortControlProps {
  value: "asc" | "desc";
  onChange: (value: "asc" | "desc") => void;
}

export const PriceSortControl = ({ value, onChange }: PriceSortControlProps) => (
  <div className="flex items-center gap-2">
    <label htmlFor="price-sort" className="text-sm font-medium">Ordenar por</label>
    <select id="price-sort" value={value} onChange={(event) => onChange(event.target.value === "desc" ? "desc" : "asc")} className="h-10 rounded-lg border border-neutral-300 bg-white px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent">
      <option value="asc">Precio: menor a mayor</option>
      <option value="desc">Precio: mayor a menor</option>
    </select>
  </div>
);