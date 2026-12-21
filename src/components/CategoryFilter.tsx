type Props = {
  categories: string[];
  category: string;
  setCategory: (category: string) => void;
};

export default function CategoryFilter({
  categories,
  category,
  setCategory,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xl">
      {categories.map((item) => (
        <button
          key={item}
          onClick={() => setCategory(item)}
          aria-pressed={category === item}
          className={`px-gutter-md py-2 rounded-full font-label text-label-lg transition-colors ${
            category === item
              ? "bg-light-primary text-white"
              : "bg-white border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}