import { useState } from 'react'
// Gambar dengan placeholder rapi jika file belum ada.
export default function Img({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed)
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-neutral-100 text-sm text-neutral-400 dark:bg-neutral-900 dark:text-neutral-600 ${className}`}>
        <span className="px-4 text-center">{alt}</span>
      </div>
    )
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
}
