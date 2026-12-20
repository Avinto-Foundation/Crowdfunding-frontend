type Props = {
  search: string;
  setSearch: (value: string) => void;
  onSearch: () => void;
};

export default function SearchBar({
  search,
  setSearch,
  onSearch,
}: Props) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
      className="flex items-center w-full max-w-xl bg-white border border-light-outline-variant rounded-md px-gutter-md py-2 gap-gutter-sm"
    >
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search campaigns..."
        aria-label="Search campaigns"
        className="flex-1 min-w-0 border-0 bg-transparent p-0 font-body text-body-md focus:ring-0"
      />

      <button
        type="submit"
        className="px-gutter-md py-2 rounded bg-light-primary text-white font-label text-label-lg hover:bg-light-primary-container"
      >
        Search
      </button>
    </form>
  );
}