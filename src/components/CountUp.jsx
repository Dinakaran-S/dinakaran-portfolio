import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// Counts from 0 to `value` when it scrolls into view
function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView) return;

    const controls = animate(0, value, {
      duration: reduceMotion ? 0 : 1.4,
      ease: "easeOut",
      onUpdate: (number) => {
        if (ref.current) ref.current.textContent = Math.round(number);
      },
    });
    return () => controls.stop();
  }, [inView, value, reduceMotion]);

  return (
    <>
      {/* Screen readers get the final number, not the counting */}
      <span ref={ref} aria-hidden="true">0</span>
      <span className="sr-only">{value}</span>
    </>
  );
}

export default CountUp;
