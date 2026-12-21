
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

function getEmbedUrl(url) {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1);
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }

    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      const id = parsed.searchParams.get("v") ||
        parsed.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1];

      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const id = parsed.pathname.match(/\/(?:video\/)?(\d+)/)?.[1];
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    return null;
  }

  return null;
}

function isVideoLike(item) {
  return item.type === "video" || item.type === "embed";
}

function GalleryMedia({ item }) {
  // A ready-made element, e.g. the project's signature artwork.
  if (item.type === "custom") {
    return item.content;
  }

  if (isVideoLike(item)) {
    // YouTube / Vimeo links become embeds; anything else plays as a local file.
    const embedUrl = getEmbedUrl(item.src);

    if (embedUrl) {
      return (
        <iframe
          className="project-gallery-embed"
          src={embedUrl}
          title={item.alt || item.caption || "Project video"}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      );
    }

    return (
      <video
        className="project-gallery-video"
        src={item.src}
        poster={item.poster}
        controls
        playsInline
        preload="metadata"
        aria-label={item.alt || item.caption || "Project video"}
      >
        Your browser does not support embedded video.
      </video>
    );
  }

  return (
    <img
      className="project-gallery-image"
      src={item.src}
      alt={item.alt || item.caption || "Project image"}
      draggable="false"
    />
  );
}

function Thumbnail({ item }) {
  if (item.type === "image") {
    return <img src={item.src} alt="" loading="lazy" draggable="false" />;
  }
  if (item.type === "custom") {
    return <span className="gallery-thumb-label">Artwork</span>;
  }
  return <span className="gallery-thumb-label">Video</span>;
}

// A full-screen gallery that pops up over the project page.
// The first item is always the project's cover artwork.
export default function ProjectGallery({
  items = [],
  projectTitle = "Project",
  open = false,
  startIndex = 0,
  onClose,
}) {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(startIndex);
  const [wasOpen, setWasOpen] = useState(open);

  // Start from the requested photo each time the gallery opens.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setIndex(startIndex);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!open && dialog.open) {
      dialog.close();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!items.length) return null;

  const item = items[index];
  const step = (direction) =>
    setIndex((current) => (current + direction + items.length) % items.length);

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  }

  return (
    <dialog
      ref={dialogRef}
      className="gallery-dialog"
      aria-label={`${projectTitle} gallery`}
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      onKeyDown={handleKeyDown}
    >
      {open && (
        <div className="gallery-inner">
          <div className="gallery-bar">
            <p>
              {item.caption ?? projectTitle}
              <span>
                {" "}
                · {index + 1} of {items.length}
              </span>
            </p>
            <button
              type="button"
              className="gallery-round"
              onClick={() => onClose?.()}
              aria-label="Close gallery"
            >
              <X size={20} />
            </button>
          </div>

          <div className="gallery-stage">
            <button
              type="button"
              className="gallery-round"
              onClick={() => step(-1)}
              aria-label="Previous"
            >
              <ArrowLeft size={20} />
            </button>

            <div className="gallery-media" key={index}>
              <GalleryMedia item={item} />
            </div>

            <button
              type="button"
              className="gallery-round"
              onClick={() => step(1)}
              aria-label="Next"
            >
              <ArrowRight size={20} />
            </button>
          </div>

          <div className="gallery-thumbs">
            {items.map((thumb, thumbIndex) => (
              <button
                key={thumb.src ?? thumb.caption ?? thumbIndex}
                type="button"
                className={`gallery-thumb ${thumbIndex === index ? "is-active" : ""}`}
                onClick={() => setIndex(thumbIndex)}
                aria-label={`Show ${thumb.caption ?? `item ${thumbIndex + 1}`}`}
                aria-current={thumbIndex === index ? "true" : undefined}
              >
                <Thumbnail item={thumb} />
              </button>
            ))}
          </div>
        </div>
      )}
    </dialog>
  );
}
