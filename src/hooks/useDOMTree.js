"use client";

import { useMemo, useState } from "react";
import { parseHTML } from "../utils/domparser";

export default function useDOMTree(initialHTML = "<div><h1>Hello</h1><p>World</p></div>") {
const [source, setSource] = useState(initialHTML);
const tree = useMemo(() => parseHTML(source || ""), [source]);
const [selectedNode, setSelectedNode] = useState(null);

// Utility: find a node by id in the tree
const findNode = (id) => {
if (!tree || !id) return null;
const stack = [tree];
while (stack.length) {
const n = stack.pop();
if (n.id === id) return n;
if (n.children?.length) stack.push(...n.children);
}
return null;
};

return {
source,
setSource,
tree,
selectedNode,
setSelectedNode,
findNode
};
}