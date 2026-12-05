import { useState } from "react";

function SearchFilter({ searchData }) {
  const [inpVal, setInpVal] = useState("");

  function handleChange(e) {
    const value = e.target.value;

    setInpVal(value);
    searchData(value.trim());
  }

  function handleClear() {
    setInpVal("");
    searchData("");
  }

  return (
    <div className="w-full min-w-0 flex justify-center items-center gap-3 px-1">
      <input
        value={inpVal}
        onChange={handleChange}
        className="w-full min-w-0 max-w-[30rem] px-2 py-2 text-base sm:text-xl rounded-xl shadow-[0px_0px_10px_1px_#fff]"
        type="text"
        placeholder="Search products..."
      />

      <button
        type="button"
        onClick={handleClear}
        className="shrink-0 border-0 px-4 py-2 rounded bg-blue-600 cursor-pointer transition-all duration-150 hover:scale-95"
      >
        Clear
      </button>
    </div>
  );
}

export default SearchFilter;