// Lightweight pixel-dot mountain canvas texture (see public/mountain-dots.svg).
// Positioning is left to the caller via className.
export function CanvasTexture({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none bg-[url(/mountain-dots.svg)] bg-cover bg-bottom bg-no-repeat ${className}`}
    />
  )
}
