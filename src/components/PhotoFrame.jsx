import { useState } from "react";

// Your photo as a black and yellow comic print. Hover or tap and it wipes to the
// real photo. The print is made with CSS only (see .photo-print in brutalism.css).
function PhotoFrame({ src, name }) {
  const [real, setReal] = useState(false); // a tap or click keeps the real photo

  return (
    <button
      type="button"
      className="photo-frame photo-reveal"
      aria-pressed={real}
      aria-label={`Show the colour photo of ${name}`}
      onClick={() => setReal(!real)}
    >
      <img src={src} alt={name} />

      {/* A second copy of the photo, on top, printed in dots */}
      <span className="photo-print" aria-hidden="true">
        <span className="photo-dots">
          <img src={src} alt="" />
        </span>
      </span>

      <span className="photo-hint" aria-hidden="true" />
    </button>
  );
}

export default PhotoFrame;
