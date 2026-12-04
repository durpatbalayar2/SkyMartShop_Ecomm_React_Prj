import { useState } from "react";

function SearchFilter({ searchData }) {
  const [inpVal, setInpVal] = useState("");

  function handleChange(e) {
    setInpVal(e.target.value); // update the input
    searchData(inpVal.trim()); // update the parent
  }

  function handleClear() {
    setInpVal("");
    searchData("");
  }

  return (
    <div className="flex gap-4 justify-center">
      <input
        value={inpVal}
        onChange={handleChange}
        className="w-120 px-2 py-2 text-xl rounded-xl shadow-[0px_0px_10px_1px_#fff]"
        type="text"
        placeholder="search products..."
      />

      <button
        type="button"
        onClick={handleClear}
        className="border-0 px-4 py-2 rounded bg-blue-600 cursor-pointer transition-all duration-150 hover:scale-95"
      >
        Clear
      </button>
    </div>
  );
}

export default SearchFilter;
