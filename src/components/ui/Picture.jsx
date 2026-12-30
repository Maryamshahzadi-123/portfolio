import { useState } from 'react'

// Shows the image, or the fallback until the file exists in /public.
export default function Picture({ src, alt, fallback, className }) {
  const [missing, setMissing] = useState(false)

  return (
    <div className={className}>
      {missing ? fallback : <img src={src} alt={alt} onError={() => setMissing(true)} />}
    </div>
  )
}
