// Resizes + compresses an image file to a JPEG data URL (kept small so it fits in a Firestore document).
export async function compressImage(file, maxW = 1200, quality = 0.82) {
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, maxW / bmp.width)
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale)
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
  let q = quality, out = c.toDataURL('image/jpeg', q)
  while (out.length > 700000 && q > 0.4) { q -= 0.1; out = c.toDataURL('image/jpeg', q) }
  if (out.length > 900000) throw new Error('Image is too large even after compression. Use a smaller image.')
  return out
}
