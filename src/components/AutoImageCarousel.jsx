import { ChevronLeft, ChevronRight } from "lucide-react";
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
 */
export default function AutoImageCarousel({
  photos,
  getLabel = (photo) => photo.alt ?? photo.label ?? "",
  language = "es",
  className = "",
  heightClassName = "h-[400px] sm:h-[480px]",
  imageFit = "cover",
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentPhoto = photos[activeIndex];
  const previousLabel = language === "en" ? "Previous photo" : "Foto anterior";
  const nextLabel = language === "en" ? "Next photo" : "Siguiente foto";

  useEffect(() => {
    setActiveIndex(0);
  }, [photos]);

  useEffect(() => {
    if (photos.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % photos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [photos.length]);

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
    </div>
  );
}
