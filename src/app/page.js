"use client";

import { useState } from "react";
import CodeEditor from "../components/CodeEditor";
import DOMTree from "../components/DOMTree";
import NodeDetails from "../components/NodeDetails";
import useDOMTree from "../hooks/useDOMTree";

export default function HomePage() {
  const {
    source,
    setSource,
    tree,
    selectedNode,
    setSelectedNode
  } = useDOMTree(`<div class="container">
  <header>
    <h1>Hello World</h1>
    <nav>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <p>This is a sample HTML structure for visualization.</p>
    <button type="button">Click me</button>
  </main>
</div>`);

  return (
    <div className="h-full flex">
      {/* Left Panel - Code Editor */}
      <div className="w-1/3 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            HTML Code
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Paste your HTML code to visualize the DOM structure
          </p>
        </div>
        <div className="flex-1 bg-gray-50 dark:bg-slate-800">
          <CodeEditor value={source} onChange={setSource} />
        </div>
      </div>

      {/* Middle Panel - DOM Tree */}
      <div className="w-1/3 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            DOM Tree
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Interactive visualization of your HTML structure
          </p>
        </div>
        <div className="flex-1">
          <DOMTree 
            treeData={tree} 
            selectedNode={selectedNode} 
            setSelectedNode={setSelectedNode} 
          />
        </div>
      </div>

      {/* Right Panel - Node Details */}
      <div className="w-1/3 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            Node Details
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {selectedNode ? "Properties and methods" : "Select a node to view details"}
          </p>
        </div>
        <div className="flex-1 p-4 overflow-auto">
          {selectedNode ? (
            <NodeDetails node={selectedNode} />
          ) : (
            <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
              <svg 
                className="mx-auto h-12 w-12 mb-4" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={1} 
                  d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.122 2.122" 
                />
              </svg>
              <p>Click on any node in the DOM tree to view its details and available JavaScript methods.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
