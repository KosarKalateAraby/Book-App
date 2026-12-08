import { IoSearchSharp } from "react-icons/io5";

function SearchBox({ search, setSearch, SearchHandler }) {
  return (
    <div className="flex gap-1 items-center">
      <input
        className="p-2 border-gray-200"
        type="text"
        placeholder="search title"
        value={search}
        onChange={(e) => setSearch(e.target.value.toLowerCase())}
      />
      <button onClick={() => SearchHandler(search)}>
        <IoSearchSharp />
      </button>
    </div>
  );
}

export default SearchBox;
