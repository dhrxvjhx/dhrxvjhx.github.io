
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, Play, X } from "lucide-react";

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
      loading="lazy"
      draggable="false"
    />
  );
}

export default function ProjectGallery({
  items = [],
  projectTitle = "Project",
  label = "Inside the project",
  showTitle = true,
}) {
  const trackRef = useRef(null);
  const dragRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const dialogRef = useRef(null);
  const justDraggedRef = useRef(false);

  // Only images open in the full-size viewer.
  const imageIndexes = items
    .map((item, index) => (item.type === "image" ? index : null))
    .filter((index) => index !== null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxIndex !== null && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }

    if (lightboxIndex === null && dialog.open) {
      dialog.close();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  if (!items.length) return null;

  function openLightbox(index) {
    // A mouse drag ends with a click; don't treat that as "open".
    if (justDraggedRef.current) return;
    setLightboxIndex(index);
  }

  function stepLightbox(direction) {
    const position = imageIndexes.indexOf(lightboxIndex);
    const next = imageIndexes[position + direction];
    if (next !== undefined) setLightboxIndex(next);
  }

  const lightboxItem = lightboxIndex !== null ? items[lightboxIndex] : null;
  const lightboxPosition = imageIndexes.indexOf(lightboxIndex);

  // Click-and-drag scrolling for mouse users. Touch and trackpads
  // already scroll the track natively, so they are left alone.
  function handlePointerDown(event) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if (event.target.closest("video, iframe")) return;

    const track = trackRef.current;
    justDraggedRef.current = false;
    dragRef.current = {
      startX: event.clientX,
      startScroll: track.scrollLeft,
      moved: false,
    };
  }

  function handlePointerMove(event) {
    const drag = dragRef.current;
    if (!drag) return;

    const distance = event.clientX - drag.startX;

    if (!drag.moved && Math.abs(distance) > 4) {
      drag.moved = true;
      setIsDragging(true);
      trackRef.current.setPointerCapture?.(event.pointerId);
    }

    if (drag.moved) {
      trackRef.current.scrollLeft = drag.startScroll - distance;
    }
  }

  function handlePointerUp(event) {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.moved) return;

    trackRef.current.releasePointerCapture?.(event.pointerId);
    setIsDragging(false);
    justDraggedRef.current = true;
    // Settle on the nearest slide once the drag ends.
    goTo(nearestIndex());
  }

  function nearestIndex() {
    const track = trackRef.current;
    if (!track) return 0;

    const slides = Array.from(track.children);
    if (!slides.length) return 0;

    const trackCenter =
      track.getBoundingClientRect().left + track.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    slides.forEach((slide, index) => {
      const rect = slide.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const distance = Math.abs(trackCenter - center);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  }

  function updateIndex() {
    setActiveIndex(nearestIndex());
  }

  function goTo(index) {
    const track = trackRef.current;
    if (!track) return;

    const slides = track.children;
    const safeIndex = Math.max(0, Math.min(index, slides.length - 1));

    slides[safeIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });

    setActiveIndex(safeIndex);
  }

  return (
    <section
      className={`project-gallery container ${showTitle ? "" : "is-compact"} ${
        items.length === 1 ? "is-single" : ""
      }`}
      aria-label={`${projectTitle} media gallery`}
    >
      <div className="project-gallery-heading">
        <div>
          <span className="section-label">{label}</span>
          {showTitle && (
            <h2 className="project-gallery-title serif">
              Selected <span>frames.</span>
            </h2>
          )}
        </div>

        {items.length > 1 && (
        <div className="project-gallery-controls">
          <span className="project-gallery-counter" aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")}
            <span> / </span>
            {String(items.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            className="project-gallery-arrow"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous media"
          >
            <ArrowLeft size={17} />
          </button>

          <button
            type="button"
            className="project-gallery-arrow"
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex === items.length - 1}
            aria-label="Next media"
          >
            <ArrowRight size={17} />
          </button>
        </div>
        )}
      </div>

      <div
        className={`project-gallery-track ${isDragging ? "is-dragging" : ""}`}
        ref={trackRef}
        onScroll={updateIndex}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") goTo(activeIndex + 1);
          if (event.key === "ArrowLeft") goTo(activeIndex - 1);
        }}
        tabIndex={0}
        aria-label="Scrollable project media. Use arrow keys to navigate."
      >
        {items.map((item, index) => (
          <figure className="project-gallery-slide" key={`${item.src ?? item.type}-${index}`}>
            <div className={`project-gallery-frame ${isVideoLike(item) ? "is-video" : ""}`}>
              {item.type === "image" ? (
                <button
                  type="button"
                  className="project-gallery-zoom"
                  onClick={() => openLightbox(index)}
                  aria-label={`View full size: ${item.caption || item.alt || "image"}`}
                >
                  <GalleryMedia item={item} />
                  <span className="project-gallery-media-label is-zoom">
                    <Maximize2 size={12} />
                    VIEW
                  </span>
                </button>
              ) : (
                <GalleryMedia item={item} />
              )}

              {isVideoLike(item) && (
                <span className="project-gallery-media-label">
                  <Play size={12} />
                  VIDEO
                </span>
              )}
            </div>

            <figcaption className="project-gallery-caption">
              <span className="project-gallery-caption-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item.caption || item.alt || `${projectTitle} — frame ${index + 1}`}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {items.length > 1 && (
      <div className="project-gallery-progress">
        {items.map((item, index) => (
          <button
            type="button"
            key={`${item.src ?? item.type}-dot-${index}`}
            className={`project-gallery-dot ${index === activeIndex ? "is-active" : ""}`}
            onClick={() => goTo(index)}
            tabIndex={-1}
            aria-label={`Go to media ${index + 1}`}
          />
        ))}
      </div>
      )}

      <dialog
        ref={dialogRef}
        className="project-lightbox"
        aria-label={lightboxItem?.caption || "Image viewer"}
        onClose={() => setLightboxIndex(null)}
        onClick={(event) => {
          // Clicking the dark backdrop closes the viewer.
          if (event.target === event.currentTarget) setLightboxIndex(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") stepLightbox(1);
          if (event.key === "ArrowLeft") stepLightbox(-1);
        }}
      >
        {lightboxItem && (
          <div className="project-lightbox-inner">
            <div className="project-lightbox-bar">
              <span className="project-gallery-counter">
                {String(lightboxPosition + 1).padStart(2, "0")}
                <span> / </span>
                {String(imageIndexes.length).padStart(2, "0")}
              </span>

              <div className="project-gallery-controls">
                {imageIndexes.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="project-gallery-arrow"
                      onClick={() => stepLightbox(-1)}
                      disabled={lightboxPosition === 0}
                      aria-label="Previous image"
                    >
                      <ArrowLeft size={17} />
                    </button>
                    <button
                      type="button"
                      className="project-gallery-arrow"
                      onClick={() => stepLightbox(1)}
                      disabled={lightboxPosition === imageIndexes.length - 1}
                      aria-label="Next image"
                    >
                      <ArrowRight size={17} />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="project-gallery-arrow"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image viewer"
                  autoFocus
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <img
              className="project-lightbox-image"
              src={lightboxItem.src}
              alt={lightboxItem.alt || lightboxItem.caption || "Project image"}
            />

            {lightboxItem.caption && (
              <p className="project-lightbox-caption">{lightboxItem.caption}</p>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
