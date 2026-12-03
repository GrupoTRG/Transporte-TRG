import { useEffect, useRef } from "react";
export default function Lightbox({ photos, index, setIndex, close }) {
  const closeButton = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    closeButton.current?.focus();
    const key = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") setIndex((i) => (i + 1) % photos.length);
      if (event.key === "ArrowLeft")
        setIndex((i) => (i - 1 + photos.length) % photos.length);
      if (event.key === "Tab") {
        event.preventDefault();
        closeButton.current?.focus();
      }
    };
    document.addEventListener("keydown", key);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [photos.length, close, setIndex]);
  return (
    <div
      className="photo-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Galería de imágenes"
      onClick={close}
    >
      <button
        ref={closeButton}
        className="lightbox-close"
        onClick={close}
        aria-label="Cerrar galería"
      >
        ×
      </button>
      <button
        className="lightbox-prev"
        aria-label="Imagen anterior"
        onClick={(e) => {
          e.stopPropagation();
          setIndex((index - 1 + photos.length) % photos.length);
        }}
      >
        ‹
      </button>
      <img
        src={photos[index]}
        alt={`Equipo TRG — fotografía ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
      />
      <button
        className="lightbox-next"
        aria-label="Imagen siguiente"
        onClick={(e) => {
          e.stopPropagation();
          setIndex((index + 1) % photos.length);
        }}
      >
        ›
      </button>
      <span className="lightbox-counter">
        {index + 1} / {photos.length}
      </span>
    </div>
  );
}
