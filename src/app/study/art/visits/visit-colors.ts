// One representative color per stop, in itinerary order. For each CC0 or public-domain
// thumbnail, pick a recurring tone from the nine most populous RGB buckets (32 levels
// per channel per bucket) and use its mean RGB. Never request a remote reproduction.
const samples: Record<string, string> = {
  'caravaggio-01':'#302b25', 'vermeer-02':'#b0ac97', 'turner-05':'#c8d3cf',
  'monet-01':'#758785', 'van-gogh-04':'#0f4b8a', 'leonardo-01':'#6c764b',
  'raphael-06':'#a8946b', 'vermeer-01':'#241b0f', 'rembrandt-03':'#691b15',
  'gentileschi-05':'#af8f72', 'monet-03':'#8f9bab', 'cezanne-05':'#6d6f53',
  'van-gogh-07':'#ceac0e', 'monet-05':'#576c4f', 'raphael-01':'#d5ccad',
  'rembrandt-01':'#6f4a14', 'goya-05':'#31271a', 'gentileschi-01':'#4b160e',
  'goya-01':'#ad8758', 'morisot-01':'#af9689', 'cassatt-01':'#707687',
  'van-gogh-02':'#1c2314', 'cezanne-02':'#8c7237', 'turner-02':'#b4bac9',
  'van-gogh-03':'#97740c', 'cezanne-01':'#94a998', 'kandinsky-02':'#312d29',
  'cassatt-05':'#73906c', 'van-gogh-05':'#72311a', 'turner-01':'#95876f',
  'vermeer-07':'#322d29', 'monet-04':'#768691', 'morisot-02':'#507272',
  'cassatt-02':'#328791',
};

// Interpretations of descriptions in paintings.json and editorial-v2.json, not samples.
const interpretations:Record<string,string> = {
  'magritte-01':'#7ea6c1', // sky
  'picasso-02':'#60294f', // darker, saturated reflection
  'matisse-01':'#ae3d2c', // red field
  'pollock-02':'#302e2c', // dark lines
};

export function visitColors(ids:string[]) {
  return ids.map(id=>({color:samples[id] ?? interpretations[id], interpreted:!!interpretations[id]}));
}
