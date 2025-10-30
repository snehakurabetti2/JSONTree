import React, { useState, useCallback, useRef } from "react";
import JsonEditor from "./components/JsonEditor";
import TreeCanvas from "./components/TreeCanvas";
import SearchBar from "./components/SearchBar";
import Controls from "./components/Controls";

export default function App() {
  const [jsonText, setJsonText] = useState("");
  const [nodesEdges, setNodesEdges] = useState({ nodes: [], edges: [] });
  const [message, setMessage] = useState("");
  const [dark, setDark] = useState(false);
  const flowRef = useRef(null);

  const sample = `{
  "user": {
    "id": 1,
    "name": "Ram Patil",
    "address": {
      "city": "Pune",
      "country": "India"
    },
    "items": ["item1", "item2"]
  }
}`;

  const handleVisualize = useCallback(() => {
    try {
      const parsedJson = JSON.parse(jsonText || sample);
      import("./utils/jsonToFlow").then((mod) => {
        const { buildTree } = mod;
        const { nodes, edges } = buildTree(parsedJson, "$");
        setNodesEdges({ nodes, edges });
        setMessage("Tree generated successfully!");
      });
    } catch (e) {
      setMessage("Invalid JSON: " + e.message);
    }
  }, [jsonText, sample]);

  const handleClear = () => {
    setJsonText("");
    setNodesEdges({ nodes: [], edges: [] });
    setMessage("");
  };

  return (
    <div className={`${dark ? "dark bg-gray-900 text-white" : "bg-gray-50 text-black"} min-h-screen p-6`}>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">JSON Tree Visualizer</h1>
          <div className="flex justify-end mb-4">
  <label className="relative inline-flex items-center cursor-pointer select-none">
    <input
      type="checkbox"
      className="sr-only peer"
      checked={dark}
      onChange={() => setDark(!dark)}
    />
    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer dark:bg-gray-700 
                    peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[2px] 
                    after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full 
                    after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>

    
    <span className={`ml-3 text-sm font-medium transition-colors duration-300 ${dark ? "text-white" : "text-gray-900"}`}>
      {dark ? "Dark" : "Light"} Mode
    </span>
  </label>
</div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <JsonEditor
            value={jsonText}
            setValue={setJsonText}
            sample={sample}
            onVisualize={handleVisualize}
            onClear={handleClear}
          />
          <SearchBar onSearch={(p) => setMessage(`Search: ${p}`)} />
          <Controls />
          <p className="mt-2 text-sm text-indigo-500">{message}</p>
        </div>

        <div className="col-span-2 bg-white dark:bg-gray-800 p-4 rounded shadow">
          <TreeCanvas nodes={nodesEdges.nodes} edges={nodesEdges.edges} />
        </div>
      </div>
    </div>
  );
}
