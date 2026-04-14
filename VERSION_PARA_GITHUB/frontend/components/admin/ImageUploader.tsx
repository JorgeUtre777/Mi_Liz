'use client'

import { useState, useCallback, useRef } from 'react'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Upload, X, Star, GripVertical, Loader2, ImageIcon } from 'lucide-react'

interface UploadedImage {
  url: string
  isMain: boolean
}

interface ImageUploaderProps {
  initialImages?: string[]
  initialMainImage?: string
  onChange: (images: UploadedImage[]) => void
}

export function ImageUploader({ initialImages = [], initialMainImage = '', onChange }: ImageUploaderProps) {
  const [images, setImages] = useState<UploadedImage[]>(() => {
    const all = initialMainImage
      ? [initialMainImage, ...initialImages.filter(u => u !== initialMainImage)]
      : initialImages
    return all.map((url, i) => ({ url, isMain: i === 0 }))
  })
  const [uploading, setUploading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const [dropIndex, setDropIndex] = useState<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const supabase = createClient()

  const notify = (updated: UploadedImage[]) => {
    setImages(updated)
    onChange(updated)
  }

  const uploadFiles = useCallback(async (files: FileList | File[]) => {
    const fileArray = Array.from(files).filter(f => f.type.startsWith('image/'))
    if (!fileArray.length) return

    setUploading(true)
    const newImages: UploadedImage[] = []

    for (const file of fileArray) {
      const ext = file.name.split('.').pop() || 'jpg'
      const fileName = `properties/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

      const { error } = await supabase.storage
        .from('property-images')
        .upload(fileName, file, { upsert: false })

      if (error) continue

      const { data } = supabase.storage
        .from('property-images')
        .getPublicUrl(fileName)

      newImages.push({ url: data.publicUrl, isMain: false })
    }

    setUploading(false)

    setImages(prev => {
      const updated = [...prev, ...newImages]
      // If no main image set yet, make the first one main
      if (!updated.some(img => img.isMain) && updated.length > 0) {
        updated[0].isMain = true
      }
      onChange(updated)
      return updated
    })
  }, [supabase, onChange])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    uploadFiles(e.dataTransfer.files)
  }, [uploadFiles])

  const removeImage = (index: number) => {
    setImages(prev => {
      const updated = prev.filter((_, i) => i !== index)
      // If removed was main, make first remaining main
      if (prev[index].isMain && updated.length > 0) {
        updated[0].isMain = true
      }
      onChange(updated)
      return updated
    })
  }

  const setMain = (index: number) => {
    setImages(prev => {
      const updated = prev.map((img, i) => ({ ...img, isMain: i === index }))
      onChange(updated)
      return updated
    })
  }

  // Drag-to-reorder
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDragIndex(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragEnter = (index: number) => setDropIndex(index)

  const handleDragEnd = () => {
    if (dragIndex !== null && dropIndex !== null && dragIndex !== dropIndex) {
      setImages(prev => {
        const updated = [...prev]
        const [moved] = updated.splice(dragIndex, 1)
        updated.splice(dropIndex, 0, moved)
        onChange(updated)
        return updated
      })
    }
    setDragIndex(null)
    setDropIndex(null)
  }

  const mainImage = images.find(img => img.isMain)
  const galleryImages = images.filter(img => !img.isMain)

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
          dragOver
            ? 'border-amber-500 bg-amber-500/5'
            : 'border-white/10 hover:border-amber-500/40 hover:bg-white/2'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files && uploadFiles(e.target.files)}
        />
        {uploading ? (
          <div className="flex flex-col items-center gap-3 text-gray-400">
            <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
            <p className="text-sm">Subiendo imágenes...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <Upload className="w-8 h-8 text-gray-500" />
            <div>
              <p className="text-white text-sm font-medium">Arrastra fotos aquí o haz clic para seleccionar</p>
              <p className="text-gray-500 text-xs mt-1">Sin límite de fotos · JPG, PNG, WEBP · Recomendado: mín. 1200px de ancho</p>
            </div>
          </div>
        )}
      </div>

      {/* Images grid */}
      {images.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs text-gray-500 uppercase tracking-widest">
            {images.length} foto{images.length !== 1 ? 's' : ''} · Arrastra para reordenar · La primera con ★ es la imagen principal
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {images.map((img, index) => (
              <div
                key={img.url}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragEnter={() => handleDragEnter(index)}
                onDragEnd={handleDragEnd}
                className={`relative group rounded-xl overflow-hidden aspect-[4/3] bg-zinc-800 border-2 transition-all cursor-grab active:cursor-grabbing ${
                  img.isMain
                    ? 'border-amber-500'
                    : dropIndex === index
                    ? 'border-amber-500/50 scale-105'
                    : 'border-white/5'
                }`}
              >
                <Image
                  src={img.url}
                  alt={`Foto ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                  {!img.isMain && (
                    <button
                      type="button"
                      onClick={() => setMain(index)}
                      className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
                    >
                      <Star className="w-3 h-3" />
                      Principal
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="flex items-center gap-1.5 bg-red-500/80 hover:bg-red-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
                  >
                    <X className="w-3 h-3" />
                    Eliminar
                  </button>
                </div>

                {/* Main badge */}
                {img.isMain && (
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-amber-500 text-zinc-950 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    <Star className="w-2.5 h-2.5" />
                    Principal
                  </div>
                )}

                {/* Drag handle */}
                <div className="absolute top-2 right-2 text-white/50 group-hover:text-white/80 transition-colors">
                  <GripVertical className="w-4 h-4" />
                </div>

                {/* Index */}
                <div className="absolute bottom-2 right-2 bg-black/60 text-white/60 text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hidden inputs for form submission */}
      {images.map((img, index) => (
        <input key={`${img.url}-${index}`} type="hidden" name={img.isMain ? 'main_image_url' : 'gallery_urls'} value={img.url} />
      ))}
    </div>
  )
}
