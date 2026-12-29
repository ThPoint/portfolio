import { useEffect, useState } from "react";
import type { Photo } from "@/content/portfolio";

export function Gallery({ photos }: { photos: Photo[] }) {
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

  return (
    <>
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
