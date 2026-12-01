import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";

/**
 * Carrusel fotográfico con avance automático cada 5 segundos, fondo difuminado
 * para armonizar distintas proporciones, botones de navegación e indicadores.
 *
 * @param {object} props
 * @param {Array<{ key?: string, src: string, alt?: string, label?: string }>} props.photos - Arreglo de imágenes a mostrar.
 * @param {(photo: object) => string} [props.getLabel] - Función para obtener el pie de foto o texto alternativo.
 * @param {"es"|"en"} [props.language="es"] - Idioma para las etiquetas de accesibilidad.
 * @param {string} [props.className=""] - Clases adicionales para el contenedor raíz.
 * @param {string} [props.heightClassName="h-[400px] sm:h-[480px]"] - Clases de altura responsiva.
 * @param {"cover"|"contain"} [props.imageFit="cover"] - Modo de ajuste de la imagen principal.
 * @param {boolean} [props.enableFullscreen=false] - Permite abrir la galería a pantalla completa.
 */
export default function AutoImageCarousel({
  photos,
  getLabel = (photo) => photo.alt ?? photo.label ?? "",
  language = "es",
  className = "",
  heightClassName = "h-[400px] sm:h-[480px]",
  imageFit = "cover",
  enableFullscreen = false,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const currentPhoto = photos[activeIndex];
  const previousLabel = language === "en" ? "Previous photo" : "Foto anterior";
  const nextLabel = language === "en" ? "Next photo" : "Siguiente foto";
  const fullscreenLabel = language === "en" ? "View gallery full screen" : "Ver galería en pantalla completa";
  const closeLabel = language === "en" ? "Close full screen gallery" : "Cerrar galería en pantalla completa";

  useEffect(() => {
    setActiveIndex(0);
  }, [photos]);

  useEffect(() => {
    if (photos.length < 2 || isFullscreen) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % photos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [photos.length, isFullscreen]);

  useEffect(() => {
    if (!isFullscreen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsFullscreen(false);
      if (event.key === "ArrowLeft") setActiveIndex((index) => (index - 1 + photos.length) % photos.length);
      if (event.key === "ArrowRight") setActiveIndex((index) => (index + 1) % photos.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen, photos.length]);

  if (!currentPhoto) return null;

  const goTo = (index) => setActiveIndex((index + photos.length) % photos.length);

  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] bg-ink shadow-photo ${className}`}>
      <div className={`group relative ${heightClassName}`}>
        {/* Fondo difuminado sutil para que cualquier proporción se vea armónica */}
        <img
          src={currentPhoto.src}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
        />
        <img
          key={currentPhoto.src}
          src={currentPhoto.src}
          alt={getLabel(currentPhoto)}
          className={`gallery-photo-enter relative z-10 h-full w-full ${
            imageFit === "contain"
              ? "object-contain p-3"
              : "object-cover object-[center_18%]"
          }`}
          loading={activeIndex === 0 ? "eager" : "lazy"}
        />
        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        {enableFullscreen && (
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            aria-label={fullscreenLabel}
            className="absolute left-4 top-4 z-30 grid h-10 w-10 place-items-center rounded-full bg-ink/70 text-white shadow-lg backdrop-blur transition hover:scale-105 hover:bg-ink"
          >
            <Maximize2 size={19} />
          </button>
        )}
        {getLabel(currentPhoto) && (
          <p className="pointer-events-none absolute bottom-7 left-6 right-6 z-30 font-display text-xl font-semibold text-white drop-shadow sm:text-2xl">
            {getLabel(currentPhoto)}
          </p>
        )}
        {photos.length > 1 && (
          <>
            <button type="button" onClick={() => goTo(activeIndex - 1)} aria-label={previousLabel} className="absolute left-4 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg backdrop-blur transition hover:scale-105 hover:bg-white">
              <ChevronLeft size={24} />
            </button>
            <button type="button" onClick={() => goTo(activeIndex + 1)} aria-label={nextLabel} className="absolute right-4 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg backdrop-blur transition hover:scale-105 hover:bg-white">
              <ChevronRight size={24} />
            </button>
            <span className="absolute right-4 top-4 z-30 rounded-full bg-ink/70 px-3 py-1 text-sm font-bold text-white backdrop-blur">
              {activeIndex + 1} / {photos.length}
            </span>
            <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 gap-2">
              {photos.map((photo, index) => (
                <button key={photo.key ?? photo.src} type="button" onClick={() => goTo(index)} aria-label={`${language === "en" ? "View photo" : "Ver foto"} ${index + 1}`} className={`h-2.5 rounded-full transition-all ${index === activeIndex ? "w-8 bg-ember" : "w-2.5 bg-white/65 hover:bg-white"}`} />
              ))}
            </div>
          </>
        )}
      </div>
      {enableFullscreen && isFullscreen && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={fullscreenLabel}
          onClick={() => setIsFullscreen(false)}
        >
          <button
            type="button"
            onClick={() => setIsFullscreen(false)}
            aria-label={closeLabel}
            className="absolute right-4 top-4 z-30 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:right-7 sm:top-7"
          >
            <X size={23} />
          </button>
          <figure
            className="relative flex h-[82vh] w-full max-w-7xl items-center justify-center overflow-hidden rounded-2xl bg-ink/70 shadow-2xl ring-1 ring-white/15"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={currentPhoto.src}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-2xl"
            />
            <img
              key={`fullscreen-${currentPhoto.src}`}
              src={currentPhoto.src}
              alt={getLabel(currentPhoto)}
              className="relative z-10 h-full w-full object-contain p-2 sm:p-5"
            />
            {getLabel(currentPhoto) && (
              <figcaption className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-ink/90 to-transparent px-6 pb-7 pt-14 text-center font-display text-lg font-semibold text-white sm:text-2xl">
                {getLabel(currentPhoto)}
              </figcaption>
            )}
          </figure>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); goTo(activeIndex - 1); }}
                aria-label={previousLabel}
                className="absolute left-3 top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition hover:scale-105 hover:bg-white sm:left-8"
              >
                <ChevronLeft size={27} />
              </button>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); goTo(activeIndex + 1); }}
                aria-label={nextLabel}
                className="absolute right-3 top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition hover:scale-105 hover:bg-white sm:right-8"
              >
                <ChevronRight size={27} />
              </button>
              <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink/70 px-4 py-2 backdrop-blur">
                {photos.map((photo, index) => (
                  <button
                    key={photo.key ?? photo.src}
                    type="button"
                    onClick={(event) => { event.stopPropagation(); goTo(index); }}
                    aria-label={`${language === "en" ? "View photo" : "Ver foto"} ${index + 1}`}
                    aria-current={index === activeIndex ? "true" : undefined}
                    className={`h-2.5 rounded-full transition-all ${index === activeIndex ? "w-8 bg-ember" : "w-2.5 bg-white/65 hover:bg-white"}`}
                  />
                ))}
              </div>
              <span className="absolute left-1/2 top-5 z-30 -translate-x-1/2 rounded-full bg-ink/70 px-3 py-1 text-sm font-bold text-white backdrop-blur sm:top-7">
                {activeIndex + 1} / {photos.length}
              </span>
            </>
          )}
        </div>,
        document.body
      )}
    </div>
  );
}
