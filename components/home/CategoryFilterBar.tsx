import type { Category } from "@/types/accommodation";

interface CategoryFilterBarProps {
  categories: Category[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

const icons: Record<string, string> = {
  playa: "☀",
  montana: "⛰",
  ciudad: "▦",
  campo: "♧",
};

export const CategoryFilterBar = ({ categories, selectedId, onSelect }: CategoryFilterBarProps) => (
  <nav aria-label="Categorías de alojamiento" className="overflow-x-auto">
    <div className="flex w-max min-w-full gap-3 py-2">
      {[{ id: null, label: "Todas" }, ...categories].map((category) => {
        const selected = selectedId === category.id;
        return (
          <button
            key={category.id ?? "all"}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(category.id)}
            className={`flex h-12 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${selected ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"}`}
          >
            <span aria-hidden="true" className="text-lg">{category.id ? icons[category.id] ?? "◇" : "◉"}</span>
            {category.label}
          </button>
        );
      })}
    </div>
  </nav>
);