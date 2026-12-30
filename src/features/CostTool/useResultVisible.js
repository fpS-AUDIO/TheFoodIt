import { useEffect, useRef, useState } from "react";

// On phones the result is under the form: while it is out of sight the page
// shows a small bar
export function useResultVisible() {
  const resultRef = useRef(null);
  const [isResultVisible, setIsResultVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setIsResultVisible(entry.isIntersecting)
    );
    observer.observe(resultRef.current);
    return () => observer.disconnect();
  }, []);

  return { resultRef, isResultVisible };
}
