// Three priced tools in the footer. Every use is a decision:
// the seed-tin is cheap clatter, the feather veil is dear cover,
// the perch pick opens a locked cage without the key-keeper.
export const TOOLS = [
  { key: "1", name: "Seed-tin", price: 25, count: 2, verb: "Toss it: the clatter draws a keeper." },
  { key: "2", name: "Feather veil", price: 150, count: 1, verb: "Wear it: six seconds unseen in lamplight." },
  { key: "3", name: "Perch pick", price: 75, count: 1, verb: "Hold E at a cage: open it quietly." },
];
export function toolSlotLine(tool) {
  return `${tool.key} ${tool.name} ×${tool.count} −$${tool.price}`;
}
export function buyTool(tool, purse) {
  if (purse < tool.price) return false;
  tool.count += 1;
  return true;
}
export function useTool(tool) {
  if (tool.count <= 0) return false;
  tool.count -= 1;
  return true;
}
