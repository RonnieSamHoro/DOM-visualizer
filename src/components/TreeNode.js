"use client";

import { useState, useEffect } from "react";

export default function TreeNode({
  node,
  expandedNodes,
  toggleNode,
  selectedNode,
  setSelectedNode,
  depth,
}) {
  const isExpanded = expandedNodes.has(node.id);
  const hasChildren = node.children && node.children.length > 0;
  const isSelected = selectedNode?.id === node.id;

  const indent = depth * 20;

  const displayLabel =
    node.nodeType === 3
      ? `#text: "${node.nodeValue?.trim().slice(0, 25)}${node.nodeValue?.length > 25 ? "..." : ""}"`
      : `<${node.tagName}${node.attributes.length ? " ... " : ""}>`;

  return (
    <div>
      <div
        className={`flex items-center space-x-2 rounded-md cursor-pointer select-none
          ${isSelected ? "bg-blue-100 dark:bg-blue-900" : "hover:bg-gray-100 dark:hover:bg-gray-700"}
          py-1 px-2`}
        style={{ paddingLeft: indent + 8 }}
        onClick={() => setSelectedNode(node)}
        title={displayLabel}
      >
        {hasChildren && (
          <button
            aria-label={isExpanded ? "Collapse node" : "Expand node"}
            onClick={(e) => { e.stopPropagation(); toggleNode(node.id); }}
            className="text-gray-500 dark:text-gray-400"
          >
            {isExpanded ? "▼" : "▶"}
          </button>
        )}
        {!hasChildren && <span className="inline-block w-4" />} {/* placeholder for align */}

        <span className="font-mono text-sm text-gray-700 dark:text-gray-300">
          {displayLabel}
        </span>
      </div>

      {hasChildren && isExpanded && (
        <div>
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              expandedNodes={expandedNodes}
              toggleNode={toggleNode}
              selectedNode={selectedNode}
              setSelectedNode={setSelectedNode}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
