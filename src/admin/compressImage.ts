/*
 * Shrinks a photo in the browser before it is uploaded.
 *
 * Phone photos are 3–10 MB and 4000+ px wide; the site shows them at most
 * ~900 px wide (2× for sharp screens). Resizing to 2000 px on the long side
 * and re-encoding as WebP brings them to a few hundred KB — faster pages for
 * visitors, well under the bucket's 5 MB limit, and it strips EXIF, which on
 * a phone photo includes where it was taken.
 *
 * Safari before 17 cannot encode WebP from a canvas and quietly returns PNG
 * instead, so the result's type is checked and JPEG is used in that case.
 */

const MAX_SIDE = 2000
const QUALITY = 0.82

const toBlob = (canvas: HTMLCanvasElement, type: string) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, QUALITY))

export async function compressImage(file: File): Promise<Blob> {
  if (!file.type.startsWith('image/')) throw new Error(`${file.name} is not an image`)

  let bitmap: ImageBitmap
  try {
    // 'from-image' applies the EXIF rotation, so portrait photos stay upright.
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    throw new Error(`${file.name} could not be read. Try a JPEG or PNG.`)
  }

  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const context = canvas.getContext('2d')
  if (!context) throw new Error('This browser cannot resize photos')
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()

  const webp = await toBlob(canvas, 'image/webp')
  if (webp && webp.type === 'image/webp') return webp
  const jpeg = await toBlob(canvas, 'image/jpeg')
  if (jpeg) return jpeg
  throw new Error(`${file.name} could not be converted`)
}
