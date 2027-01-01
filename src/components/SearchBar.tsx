interface SearchBarProps {
  search: string;
  onSearch: (value: string) => void;
}

function SearchBar({ search, onSearch }: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search resources..."
      value={search}
      onChange={e => onSearch(e.target.value)}
      className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 w-full"
    />
  );
}

export default SearchBar;
