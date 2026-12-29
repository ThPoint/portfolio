import { useEffect, useState } from "react";
import type { Photo } from "@/content/portfolio";

export function Gallery({ photos, scroll = false }: { photos: Photo[]; scroll?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") {
        setOpen((index) => (index === null ? index : (index + 1) % photos.length));
      }
      if (event.key === "ArrowLeft") {
        setOpen((index) =>
          index === null ? index : (index - 1 + photos.length) % photos.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, photos.length]);

  if (photos.length === 0) {
    return (
      <p className="empty-photos">
        Фотографии и диплом добавим сюда — можно прислать их следующим сообщением.
      </p>
    );
  }

  const current = open === null ? null : photos[open];
  const strip = scroll && photos.length > 1;

  return (
    <>
      {strip ? (
        <div className={open === null ? "film" : "film is-paused"}>
          <div
            className="film-track"
            style={
              photos.length > 18 ? { animationDuration: `${photos.length * 4.5}s` } : undefined
            }
          >
            {[0, 1].map((copy) => (
              <div className="film-set" key={copy} aria-hidden={copy === 1}>
                {photos.map((photo, index) => (
                  <button
                    key={`${copy}-${photo.src}`}
                    type="button"
                    onClick={() => setOpen(index)}
                    aria-label={photo.alt}
                    tabIndex={copy === 1 ? -1 : 0}
                  >
                    <img src={photo.src} alt={copy === 0 ? photo.alt : ""} />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="shots">
          {photos.map((photo, index) => (
            <figure key={photo.src} className="shot">
              <button type="button" onClick={() => setOpen(index)} aria-label={photo.alt}>
                <img src={photo.src} alt={photo.alt} />
              </button>
              <figcaption>{photo.alt}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {current ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.alt}>
          <div className="lightbox-bar">
            <span>
              {open! + 1} / {photos.length}
            </span>
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" onClick={() => setOpen((open! - 1 + photos.length) % photos.length)}>
                Назад
              </button>
              <button type="button" onClick={() => setOpen((open! + 1) % photos.length)}>
                Дальше
              </button>
              <button type="button" onClick={() => setOpen(null)}>
                Закрыть
              </button>
            </div>
          </div>
          <img src={current.src} alt={current.alt} />
        </div>
      ) : null}
    </>
  );
}
