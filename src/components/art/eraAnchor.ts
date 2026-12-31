// Keep published timeline anchors stable if an editorial slug changes.
const anchors: Readonly<Record<string, string>> = {
  renaissance: 'era-renaissance',
  baroque: 'era-baroque',
  romanticism: 'era-romanticism',
  impressionism: 'era-impressionism',
  'post-impressionism': 'era-post-impressionism',
  abstraction: 'era-abstraction',
  modernism: 'era-modernism',
  surrealism: 'era-surrealism',
  'abstract-expressionism': 'era-abstract-expressionism',
};

export function eraAnchor(slug: string) {
  return anchors[slug] ?? 'era-' + slug;
}
