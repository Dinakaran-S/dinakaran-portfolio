import { useRef } from "react";
import { useInView } from "framer-motion";

// Your photo on an industrial card: labels, corner brackets and a mechanical
// "slam" entrance. The look and movement are in brutalism.css (see .brutalist-card).
function PhotoFrame({ src, name }) {
  const cardRef = useRef(null);
  const seen = useInView(cardRef, { once: true, amount: 0.3 }); // wait until it is on screen

  return (
    <div className="brutalist-container">
      <div ref={cardRef} className={seen ? "brutalist-card slam" : "brutalist-card waiting"}>
        <div className="meta-tag top-left" aria-hidden="true">[ID: SUBJECT_01]</div>
        <div className="meta-tag top-right" aria-hidden="true">44° 12&apos; N // 2026</div>
        <div className="corner-bracket top-left-bracket" aria-hidden="true">┌</div>
        <div className="corner-bracket top-right-bracket" aria-hidden="true">┐</div>
        <div className="corner-bracket bottom-left-bracket" aria-hidden="true">└</div>
        <div className="corner-bracket bottom-right-bracket" aria-hidden="true">┘</div>

        <img src={src} alt={name} className="brutalist-img" />

        <div className="meta-tag bottom-left" aria-hidden="true">[SYSTEM: ACTIVE]</div>
        <div className="meta-tag bottom-right" aria-hidden="true">[SCALE: 100%]</div>
      </div>
    </div>
  );
}

export default PhotoFrame;
