import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [term, setTerm] = useState("");
  return (
    <div className="mt-4">
      <label className="text-sm font-medium mb-1 block">Search by JSON path</label>
      <div className="flex gap-2">
        <input
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="e.g. $.user.address.city"
          className="flex-1 p-2 border rounded text-sm dark:bg-gray-800 dark:text-white"
        />
        <button onClick={() => onSearch(term)} className="px-3 py-2 bg-green-600 text-white rounded">
          Search
        </button>
      </div>
    </div>
  );
}
