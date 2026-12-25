import { useEffect, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const TILT = 14; // the most it can lean, in degrees
const SPRING = { stiffness: 120, damping: 14 }; // lower damping = more wobble

const limit = (number) => Math.max(-1, Math.min(1, number));

// A frame that turns to face the mouse, like a card held in the air.
// Phones have no mouse, so there it floats instead (see .photo-frame in brutalism.css).
function PhotoFrame({ children }) {
  const frameRef = useRef(null);
  const calm = useReducedMotion(); // some people ask their device for less movement

  // Where the mouse is, seen from the photo: -1 is far left or up, 1 is far right or down
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // The springs follow the mouse a little late, which makes it feel heavy
  const x = useSpring(mouseX, SPRING);
  const y = useSpring(mouseY, SPRING);

  const rotateX = useTransform(y, (value) => value * -TILT);
  const rotateY = useTransform(x, (value) => value * TILT);

  // The shadow slides away from the mouse. At rest it sits 10px right and down.
  const shadowX = useTransform(x, (value) => 10 - value * 18);
  const shadowY = useTransform(y, (value) => 10 - value * 18);
  const boxShadow = useMotionTemplate`${shadowX}px ${shadowY}px 0 var(--photo-shadow)`;

  useEffect(() => {
    if (calm) return;

    function follow(event) {
      if (event.pointerType !== "mouse") return;
      const box = frameRef.current.getBoundingClientRect();
      mouseX.set(limit((event.clientX - box.left - box.width / 2) / (innerWidth / 2)));
      mouseY.set(limit((event.clientY - box.top - box.height / 2) / (innerHeight / 2)));
    }

    function rest() {
      mouseX.set(0);
      mouseY.set(0);
    }

    window.addEventListener("pointermove", follow);
    document.documentElement.addEventListener("pointerleave", rest); // the mouse left the page
    return () => {
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", rest);
    };
  }, [calm, mouseX, mouseY]);

  return (
    <motion.div
      ref={frameRef}
      className="photo-frame"
      style={{ rotateX, rotateY, boxShadow, transformPerspective: 900 }}
    >
      {children}
    </motion.div>
  );
}

export default PhotoFrame;
