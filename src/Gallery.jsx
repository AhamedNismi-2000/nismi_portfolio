import { useEffect, useRef, useState } from "react";

/*
  Project media gallery: loader hook + auto-playing slideshow + lightbox.
  Images, GIFs and videos live in public/screenshots/<name>.(png|jpg|jpeg|webp|gif|mp4|webm).
  In data.js a project lists them by file name only: screenshots: ["contoso", "contoso-walkthrough"]
*/

const AUTOPLAY_MS = 4500; // time each image stays on screen
const IMAGE_EXT = ["png", "jpg", "jpeg", "webp", "gif"];
const VIDEO_EXT = ["mp4", "webm"];

export const isVideo = (url) => /\.(mp4|webm)(\?|$)/i.test(url || "");
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wrap = (k, n) => ((k % n) + n) % n;

/* ---------- media loading ---------- */
const urlCache = new Map();

const canLoad = (url) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });

const canPlay = (url) =>
  new Promise((resolve) => {
    const v = document.createElement("video");
    v.preload = "metadata";
    v.onloadedmetadata = () => resolve(true);
    v.onerror = () => resolve(false);
    v.src = url;
  });

function resolveMedia(file) {
  if (!urlCache.has(file)) {
    urlCache.set(
      file,
      (async () => {
        for (const ext of [...IMAGE_EXT, ...VIDEO_EXT]) {
          const url = `${import.meta.env.BASE_URL}screenshots/${file}.${ext}`;
          const ok = VIDEO_EXT.includes(ext) ? await canPlay(url) : await canLoad(url);
          if (ok) return url;
        }
        return null;
      })()
    );
  }
  return urlCache.get(file);
}

/** Returns the list of media URLs that actually exist for a project. */
export function useProjectImages(project) {
  const [images, setImages] = useState([]);
  useEffect(() => {
    let live = true;
    setImages([]);
    Promise.all(project.screenshots.map(resolveMedia)).then((urls) => {
      if (live) setImages(urls.filter(Boolean));
    });
    return () => { live = false; };
  }, [project.slug]);
  return images;
}

/* ---------- small local icons ---------- */
const PATHS = {
  left: <path d="m15 18-6-6 6-6" />,
  right: <path d="m9 18 6-6-6-6" />,
  close: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
  expand: <><path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="m21 3-7 7" /><path d="m3 21 7-7" /></>,
};

function Glyph({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

/* ---------- lightbox ---------- */
function Lightbox({ images, index, alt, onChange }) {
  const [zoom, setZoom] = useState(false);
  const n = images.length;
  const close = () => onChange(null);
  const step = (d) => onChange(wrap(index + d, n));

  useEffect(() => setZoom(false), [index]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, n]);

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={alt} onClick={close}>
      <button className="lb-x" aria-label="Close" onClick={close}><Glyph name="close" /></button>
      {n > 1 && <button className="lb-n l" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1); }}><Glyph name="left" size={26} /></button>}
      <figure onClick={(e) => e.stopPropagation()}>
        <div className="lb-scroll">
          {isVideo(images[index])
            ? <video key={images[index]} src={images[index]} controls autoPlay loop playsInline />
            : <img className={zoom ? "z" : ""} src={images[index]} alt={`${alt} ${index + 1}`} onClick={() => setZoom((z) => !z)} />}
        </div>
        <figcaption>{index + 1} / {n}</figcaption>
      </figure>
      {n > 1 && <button className="lb-n r" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1); }}><Glyph name="right" size={26} /></button>}
    </div>
  );
}

/* ---------- slideshow ---------- */
function Slider({ images, alt, onOpen, paused }) {
  const n = images.length;
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const touchX = useRef(null);
  const at = Math.min(index, n - 1);
  const show = (k) => setIndex(wrap(k, n));
  // No auto-advance while a video is on screen: let it play and loop.
  const auto = n > 1 && !prefersReducedMotion() && !isVideo(images[at]);
  const running = auto && !paused && !hovering;

  // Auto-advance. Depends on `at`, so any manual change restarts the timer.
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => show(at + 1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [n, at, running]);

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40 && n > 1) show(at + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      className="slider"
      role="region"
      aria-roledescription="carousel"
      aria-label={alt}
      tabIndex={0}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") show(at + 1);
        if (e.key === "ArrowLeft") show(at - 1);
      }}
    >
      <div className="s-view" onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }} onTouchEnd={onTouchEnd}>
        <button className="s-img" key={images[at]} onClick={() => onOpen(at)} aria-label="Enlarge">
          {isVideo(images[at])
            ? <video src={images[at]} muted loop autoPlay playsInline />
            : <img src={images[at]} alt={`${alt} ${at + 1}`} draggable="false" />}
        </button>
        <span className="s-count"><Glyph name="expand" size={13} />{at + 1} / {n}</span>
        {n > 1 && (
          <>
            <button className="s-nav l" aria-label="Previous" onClick={() => show(at - 1)}><Glyph name="left" /></button>
            <button className="s-nav r" aria-label="Next" onClick={() => show(at + 1)}><Glyph name="right" /></button>
          </>
        )}
        {auto && <span key={at} className={"s-bar" + (running ? "" : " hold")} style={{ "--ms": AUTOPLAY_MS + "ms" }} />}
      </div>
      {n > 1 && (
        <div className="s-dots">
          {images.map((src, k) => (
            <button key={src} className={k === at ? "on" : ""} aria-label={`Show item ${k + 1}`} aria-current={k === at} onClick={() => show(k)} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- public component: renders nothing when a project has no media ---------- */
export default function Gallery({ project }) {
  const images = useProjectImages(project);
  const [open, setOpen] = useState(null);
  if (images.length === 0) return null;
  return (
    <>
      <Slider images={images} alt={project.title} onOpen={setOpen} paused={open !== null} />
      {open !== null && <Lightbox images={images} index={open} alt={project.title} onChange={setOpen} />}
    </>
  );
}