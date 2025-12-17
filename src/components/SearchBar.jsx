import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  return (
    <div className="mb-4">
      <input
        className="border p-2 mr-2"
        placeholder="GitHub username"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        className="bg-black text-white p-2"
        onClick={() => onSearch(value)}
      >
        Search
      </button>
    </div>
  );
}
