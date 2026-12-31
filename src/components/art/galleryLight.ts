// Read a tiny sample of an already loaded local reproduction. Weight stronger
// colors so a light sky or a dark ground doesn't wash out the wall color.
export function galleryLight(image: HTMLImageElement | null) {
  // A cached image can finish before React attaches the load listener.
  if (!image?.complete || !image.naturalWidth) return;
  const wall = image.closest<HTMLElement>('.art-wall, .art-tile-image');
  if (!wall || !image.getAttribute('src')?.startsWith('/images/art/')) return;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 8;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.drawImage(image, 0, 0, 8, 8);
    const { data } = context.getImageData(0, 0, 8, 8);
    const color = [0, 0, 0];
    let total = 0;
    for (let i = 0; i < data.length; i += 4) {
      const [r, g, b] = data.subarray(i, i + 3);
      const weight = 1 + Math.max(r, g, b) - Math.min(r, g, b);
      for (let channel = 0; channel < 3; channel++) color[channel] += weight * data[i + channel];
      total += weight;
    }
    wall.style.setProperty('--art-pigment', 'rgb(' + color.map(sum => Math.round(sum / total)).join(' ') + ')');
  } catch {
    // Keep the neutral wall when the browser restricts canvas reads.
  }
}
