"use client";

import { useState, useRef, useEffect } from "react";
import TreeNode from "./TreeNode";

export default function DOMTree({ treeData, selectedNode, setSelectedNode }) {
  const containerRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });
  const dragPosRef = useRef({ x: 0, y: 0 });
  const draggingRef = useRef(false);

  // Position state for drag-to-pan
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMouseDown = (e) => {
    draggingRef.current = true;
    dragPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const onMouseUp = () => {
    draggingRef.current = false;
    posRef.current = offset;
  };

  const onMouseMove = (e) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragPosRef.current.x;
    const dy = e.clientY - dragPosRef.current.y;
    setOffset({
      x: posRef.current.x + dx,
      y: posRef.current.y + dy,
    });
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener("mouseup", onMouseUp);
    container.addEventListener("mouseleave", onMouseUp);
    container.addEventListener("mousemove", onMouseMove);

    return () => {
      container.removeEventListener("mouseup", onMouseUp);
      container.removeEventListener("mouseleave", onMouseUp);
      container.removeEventListener("mousemove", onMouseMove);
    };
  }, [offset]);

  // Recursive tree toggling state
  const [expandedNodes, setExpandedNodes] = useState(new Set());

  const toggleNode = (id) => {
    const newSet = new Set(expandedNodes);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setExpandedNodes(newSet);
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={onMouseDown}
      className="relative h-full cursor-grab select-none bg-white dark:bg-slate-800 p-4 overflow-hidden"
      style={{
        userSelect: draggingRef.current ? "none" : "auto",
      }}
    >
      <div
        className="absolute top-0 left-0"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          transition: draggingRef.current ? "none" : "transform 0.2s ease-out",
          minWidth: "300px",
        }}
      >
        {treeData && (
          <TreeNode
            node={treeData}
            expandedNodes={expandedNodes}
            toggleNode={toggleNode}
            selectedNode={selectedNode}
            setSelectedNode={setSelectedNode}
            depth={0}
          />
        )}
      </div>
    </div>
  );
}
