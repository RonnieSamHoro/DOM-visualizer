// Parses HTML string to a hierarchical tree structure for visualization
export function parseHTML(htmlString) {
  if (!htmlString.trim()) return null;

  // Check if we're in a browser environment
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    console.warn('DOMParser not available in server environment');
    return null;
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, "text/html");

  // Convert DOM nodes recursively into JS tree nodes
  function buildTree(node) {
    if (!node) return null;

    const treeNode = {
      id: Math.random().toString(36).slice(2, 9), // Unique ID for react keys
      tagName: node.nodeType === Node.TEXT_NODE ? "#text" : node.tagName?.toLowerCase() || "",
      nodeType: node.nodeType,
      nodeValue: node.nodeValue,
      attributes: node.attributes
        ? Array.from(node.attributes).map(({ name, value }) => ({ name, value }))
        : [],
      children: [],
      rawNode: node,
    };

    if (node.childNodes && node.childNodes.length > 0) {
      treeNode.children = Array.from(node.childNodes).map(buildTree).filter(Boolean);
    }
    return treeNode;
  }

  return buildTree(doc.body || doc.documentElement);
}
