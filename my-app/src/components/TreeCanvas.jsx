import React, { useCallback, useEffect, useRef } from "react";
import ReactFlow, {
  ReactFlowProvider,
  MiniMap,
  Controls,
  Background,
  applyEdgeChanges,
  applyNodeChanges,
} from "reactflow";
import "reactflow/dist/style.css";

function TreeCanvasInner({ nodes, edges, selectedNodeId, setFlowRef, onNodeClick }) {
  const rfRef = useRef(null);
  const [localNodes, setLocalNodes] = React.useState([]);
  const [localEdges, setLocalEdges] = React.useState([]);

  useEffect(() => {
    setLocalNodes(nodes.map((n) => ({ ...n })));
    setLocalEdges(edges.map((e) => ({ ...e })));
  }, [nodes, edges]);

  const onNodesChange = useCallback((changes) => {
    setLocalNodes((nds) => applyNodeChanges(changes, nds));
  }, []);

  const onEdgesChange = useCallback((changes) => {
    setLocalEdges((eds) => applyEdgeChanges(changes, eds));
  }, []);

  return (
    <div className="w-full h-[600px] bg-gray-50 dark:bg-gray-900 rounded">
      <ReactFlow
        ref={rfRef}
        nodes={localNodes}
        edges={localEdges}
        onNodeClick={(e, node) => onNodeClick?.(node)}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}

export default function TreeCanvas(props) {
  return (
    <ReactFlowProvider>
      <TreeCanvasInner {...props} />
    </ReactFlowProvider>
  );
}
