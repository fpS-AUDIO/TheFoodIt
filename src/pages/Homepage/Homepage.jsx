// 3rd party libraries
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

// styles
import styles from "./Homepage.module.css";

// add files
import videoSrc from "../../assets/home-video.mp4";
import posterSrc from "../../assets/home-poster.webp";

// components
import Button from "../../components/Button/Button";

// users who asked for less motion or less data only get the still image
function shouldPlayVideo() {
  const prefersLessMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return !prefersLessMotion && !navigator.connection?.saveData;
}

function Homepage() {
  // useNavigate just returns function to chnage route
  const navigate = useNavigate();

  // useRef to maintain the reference to video instance across renderings
  const videoRef = useRef(null);

  const [isVideoAllowed] = useState(shouldPlayVideo);

  // effect to adjust the playback speed of the video
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.85;
    }
  }, []);

  function handleClickButton() {
    navigate("/foodcost");
  }

  return (
    <>
      <div className={styles.homepage}>
        <div className={styles.bgVideo}>
          {isVideoAllowed ? (
            <video
              ref={videoRef}
              className={styles.bgVideoContent}
              src={videoSrc}
              poster={posterSrc}
              autoPlay
              muted
              loop
              // without playsInline iPhones don't play the video inside the page
              playsInline
              // the video is only a decoration
              aria-hidden="true"
            />
          ) : (
            <img className={styles.bgVideoContent} src={posterSrc} alt="" />
          )}
          <div className={styles.homeOverlay}></div>
        </div>
        <div className={styles.content}>
          <h1 className={styles.heading1}>You Create the Meals.</h1>
          <h3 className={styles.heading3}>TheFoodIt Does the Math.</h3>
          <p className={styles.paragraph}>
            Discover the true cost of your culinary creations with our Food Cost
            Calculator.
          </p>
          <Button onClick={handleClickButton} type={"cta"}>
            Try the Food Cost Calculator Now
          </Button>
        </div>
      </div>
    </>
  );
}

export default Homepage;
