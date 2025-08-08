"use client";

export default function NodeDetails({ node }) {
  if (!node) return null;

  // Format attribute string for display
  const attrString = node.attributes.length
    ? node.attributes.map(({ name, value }) => `${name}="${value}"`).join(" ")
    : "None";

  // Determine JS DOM methods based on node type
  let methods = [];

  if (node.nodeType === 1) {
    // Element
    methods = [
      ".appendChild()",
      ".removeChild()",
      ".replaceChild()",
      ".setAttribute()",
      ".getAttribute()",
      ".classList.add() / .classList.remove()",
      ".innerHTML",
      ".outerHTML",
      ".textContent",
      ".style"
    ];
  } else if (node.nodeType === 3) {
    // Text node
    methods = [
      ".textContent",
      ".nodeValue",
      ".parentNode.removeChild()"
    ];
  } else {
    methods = [
      "common node methods: .nodeValue, .parentNode"
    ];
  }

  return (
    <div className="p-6 rounded-lg bg-white/80 dark:bg-slate-800 shadow space-y-6 max-w-full">
      <div>
        <h2 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">Element Details</h2>
        <p className="font-mono bg-gray-100 dark:bg-gray-700 rounded px-3 py-2 break-all">
          {node.nodeType === 3
            ? `#text node: "${node.nodeValue?.trim().slice(0, 100)}"`
            : `<${node.tagName}${attrString !== "None" ? " " + attrString : ""}>`}
        </p>
        <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">
          Attributes: {attrString}
        </p>
      </div>

      <div>
        <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">Common JS DOM methods:</h3>
        <ul className="pl-5 list-disc space-y-1 font-mono text-blue-700 dark:text-blue-300">
          {methods.map((method) => (
            <li key={method}>{method}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
