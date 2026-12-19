import { useCallback } from "react";

// Glass card with a cursor-following spotlight glow.
function Card({ children, className = "" }) {
  const onMove = useCallback((e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);

  return (
    <div className={`card ${className}`} onMouseMove={onMove}>
      {children}
    </div>
  );
}

export default Card;
