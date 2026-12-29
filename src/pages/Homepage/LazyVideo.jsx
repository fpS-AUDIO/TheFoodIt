import { useEffect, useRef, useState } from "react";
import videoSrc from "../../assets/home-video.mp4";
import posterSrc from "../../assets/home-poster.webp";

// Users who asked for less motion or less data only get the still image
function canPlayVideo() {
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !navigator.connection?.saveData &&
    "IntersectionObserver" in window
  );
}

// The video (0.9 MB) is downloaded only when the reader gets close to it
function LazyVideo({ className }) {
  const ref = useRef(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    if (!canPlayVideo()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: "200px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  if (!isNear)
    return (
      <img
        ref={ref}
        className={className}
        src={posterSrc}
        alt=""
        width="1280"
        height="676"
        loading="lazy"
      />
    );

  return (
    <video
      className={className}
      src={videoSrc}
      poster={posterSrc}
      width="1280"
      height="676"
      autoPlay
      muted
      loop
      // without playsInline iPhones don't play the video inside the page
      playsInline
      // the video is only a decoration
      aria-hidden="true"
    />
  );
}

export default LazyVideo;
