/*
 * A location's photos: add (several at once), delete, and reorder. The
 * first photo is the one the site shows first.
 *
 * Every change goes to the server straight away and the server's answer
 * replaces what is shown, so what the admin sees is what the site will show.
 */
import React, { useRef, useState } from 'react'
import { adminApi, ApiError, type AdminLocation } from './adminApi'
import { compressImage } from './compressImage'
import { Button, Notice } from './ui'

interface Props {
  location: AdminLocation
  onChange: (location: AdminLocation) => void
  onApiError: (err: unknown) => string
}

const PhotoManager: React.FC<Props> = ({ location, onChange, onApiError }) => {
  const fileInput = useRef<HTMLInputElement>(null)
  const [progress, setProgress] = useState<string | null>(null)
  const [errors, setErrors] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)

  const images = location.images

  const upload = async (files: File[]) => {
    const photos = files.filter((file) => file.type.startsWith('image/'))
    if (!photos.length) return
    setBusy(true)
    setErrors([])
    const failed: string[] = []
    // One at a time: phones on shop Wi-Fi do better with one upload than six.
    for (const [i, file] of photos.entries()) {
      setProgress(`Uploading ${i + 1} of ${photos.length}: ${file.name}`)
      try {
        const compressed = await compressImage(file)
        onChange(await adminApi.uploadImage(location.id, compressed))
      } catch (err) {
        const message = err instanceof ApiError ? onApiError(err) : (err as Error).message
        failed.push(`${file.name}: ${message}`)
        if (err instanceof ApiError && err.status === 401) break
      }
    }
    setProgress(null)
    setErrors(failed)
    setBusy(false)
    if (fileInput.current) fileInput.current.value = ''
  }

  const move = async (index: number, by: -1 | 1) => {
    const ids = images.map((image) => image.id)
    const target = index + by
    if (target < 0 || target >= ids.length) return
    ;[ids[index], ids[target]] = [ids[target], ids[index]]
    setBusy(true)
    setErrors([])
    try {
      onChange(await adminApi.reorderImages(location.id, ids))
    } catch (err) {
      setErrors([onApiError(err)])
    } finally {
      setBusy(false)
    }
  }

  const remove = async (imageId: string) => {
    setBusy(true)
    setErrors([])
    try {
      onChange(await adminApi.deleteImage(imageId))
      setConfirmDelete(null)
    } catch (err) {
      setErrors([onApiError(err)])
    } finally {
      setBusy(false)
    }
  }

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <h3 className="text-lg font-bold">Photos</h3>
          <p className="text-sm text-black/60">
            The first photo is shown first. Photos are resized before uploading, so any phone photo is fine.
          </p>
        </div>
        <Button onClick={() => fileInput.current?.click()} disabled={busy}>
          + Add photos
        </Button>
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => upload(Array.from(e.target.files ?? []))}
        />
      </div>

      {progress && (
        <div className="mb-3">
          <Notice kind="info">{progress}</Notice>
        </div>
      )}
      {errors.length > 0 && (
        <div className="mb-3">
          <Notice kind="error">
            {errors.map((error) => (
              <div key={error}>{error}</div>
            ))}
          </Notice>
        </div>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          if (!busy) upload(Array.from(e.dataTransfer.files))
        }}
        className={`rounded-[12px] border-2 border-dashed p-3 transition-colors ${
          dragOver ? 'border-[#E52413] bg-[#E52413]/5' : 'border-black/15'
        }`}
      >
        {images.length === 0 ? (
          <p className="py-10 text-center text-sm text-black/50">
            No photos yet. Click “Add photos” or drop them here.
          </p>
        ) : (
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {images.map((image, index) => (
              <li key={image.id} className="rounded-[10px] bg-white border border-black/10 overflow-hidden">
                <div className="relative" style={{ aspectRatio: '4 / 3' }}>
                  <img src={image.url} alt={`Photo ${index + 1}`} className="w-full h-full object-cover" loading="lazy" />
                  <span className="absolute top-2 left-2 rounded-full bg-black/70 px-2 py-0.5 text-xs font-bold text-white">
                    {index === 0 ? '1 · first' : index + 1}
                  </span>
                </div>
                {confirmDelete === image.id ? (
                  <div className="p-2 text-xs">
                    <p className="mb-2 text-[#8a1308]">Delete this photo?</p>
                    <div className="flex gap-2">
                      <Button variant="secondary" className="flex-1 px-2 py-1" onClick={() => setConfirmDelete(null)} disabled={busy}>
                        No
                      </Button>
                      <Button className="flex-1 px-2 py-1" onClick={() => remove(image.id)} disabled={busy}>
                        Delete
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-1">
                    <div className="flex">
                      <Button
                        variant="ghost"
                        className="px-2"
                        aria-label="Move earlier"
                        title="Move earlier"
                        disabled={busy || index === 0}
                        onClick={() => move(index, -1)}
                      >
                        ←
                      </Button>
                      <Button
                        variant="ghost"
                        className="px-2"
                        aria-label="Move later"
                        title="Move later"
                        disabled={busy || index === images.length - 1}
                        onClick={() => move(index, 1)}
                      >
                        →
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      className="px-2 text-[#b3180b]"
                      onClick={() => setConfirmDelete(image.id)}
                      disabled={busy}
                    >
                      Delete
                    </Button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default PhotoManager
