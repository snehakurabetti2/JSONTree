import React from "react";

export default function JsonEditor({ value, setValue, sample, onVisualize, onClear }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">JSON Input</label>

      <textarea
        className="w-full h-56 p-2 border rounded resize-none text-sm 
                   bg-slate-50 text-gray-900 
                   dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 
                   focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
        placeholder={sample}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <div className="flex gap-2 mt-3">
        <button
          onClick={onVisualize}
          className="px-3 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
        >
          Visualize
        </button>

        <button
          onClick={() => setValue(sample)}
          className="px-3 py-2 bg-gray-300 text-gray-900 rounded dark:bg-gray-700 dark:text-white hover:opacity-90 transition"
        >
          Load Sample
        </button>

        <button
          onClick={onClear}
          className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

