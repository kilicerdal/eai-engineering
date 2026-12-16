export type StudioSearchItem = {
  title: string;
  type: string;
  description: string;
  keywords: string;
};

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/\s+/g, " ");
}

/** Match words across fields, prioritizing titles while retaining the library order for ties. */
export function searchStudio<T extends StudioSearchItem>(items: readonly T[], query: string): T[] {
  const phrase = normalize(query.slice(0, 120));
  if (!phrase) return [];
  const words = [...new Set(phrase.split(" "))];
  return items.flatMap((item, index) => {
    const title = normalize(item.title);
    const text = normalize(`${item.title} ${item.type} ${item.description} ${item.keywords}`);
    if (!words.every((word) => text.includes(word))) return [];
    const titleMatches = words.filter((word) => title.includes(word)).length;
    const priority = title === phrase ? 3 : title.startsWith(phrase) ? 2 : 0;
    return [{ item, index, priority, titleMatches }];
  }).sort((a, b) => b.priority - a.priority || b.titleMatches - a.titleMatches || a.index - b.index)
    .map(({ item }) => item);
}
