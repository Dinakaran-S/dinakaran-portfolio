import { useRef, useState } from "react";
import { useInView } from "framer-motion";

// Your photo behind a pane of glass that cracks and falls away.
// Click or tap to break it again. The movement is in brutalism.css (see .glass).

const HIT = { x: 52, y: 36 }; // where the glass is struck, in % of the frame
const RAYS = 11; // cracks that run out from the hit
const RINGS = [0, 17, 40, 150]; // how far from the hit each ring of pieces ends

// Uneven numbers that are the same every time, so the glass always breaks alike
const uneven = (seed) => (((Math.sin(seed * 91.7) * 43758.5) % 1) + 1) % 1;

// The corner of a piece: ray number and ring number
function corner(ray, ring) {
  if (ring === 0) return [HIT.x, HIT.y];
  const i = ray % RAYS;
  const angle = ((i + uneven(i + 1) * 0.6) / RAYS) * 2 * Math.PI;
  const far = RINGS[ring] * (0.75 + uneven(i * 7 + ring) * 0.5);
  return [HIT.x + Math.cos(angle) * far, HIT.y + Math.sin(angle) * far * 0.8];
}

const SHARDS = [];
for (let ray = 0; ray < RAYS; ray++) {
  for (let ring = 0; ring < RINGS.length - 1; ring++) {
    const points = [corner(ray, ring), corner(ray, ring + 1), corner(ray + 1, ring + 1)];
    if (ring > 0) points.push(corner(ray + 1, ring));

    const middleX = points.reduce((sum, [x]) => sum + x, 0) / points.length;
    const middleY = points.reduce((sum, [, y]) => sum + y, 0) / points.length;
    const seed = ray * 3 + ring;

    SHARDS.push({
      clipPath: `polygon(${points.map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}%`).join(", ")})`,
      transformOrigin: `${middleX.toFixed(1)}% ${middleY.toFixed(1)}%`,
      "--x": `${((middleX - HIT.x) * 2.2).toFixed(0)}px`,
      "--y": `${((middleY - HIT.y) * 1.4 + 220).toFixed(0)}px`,
      "--turn": `${((uneven(seed) - 0.5) * 140).toFixed(0)}deg`,
      "--light": (0.8 + uneven(seed + 5) * 0.45).toFixed(2),
      "--wait": `${(ring * 0.09 + uneven(seed + 9) * 0.08).toFixed(2)}s`,
    });
  }
}

const CRACKS = Array.from({ length: RAYS }, (_, ray) =>
  [0, 1, 2, 3].map((ring) => corner(ray, ring).join(",")).join(" ")
);
const WEB = [1, 2].map((ring) =>
  Array.from({ length: RAYS + 1 }, (_, ray) => corner(ray, ring).join(",")).join(" ")
);

function PhotoFrame({ src, name }) {
  const frameRef = useRef(null);
  const seen = useInView(frameRef, { once: true, amount: 0.5 }); // wait until it is on screen
  const [hits, setHits] = useState(0);

  return (
    <button
      ref={frameRef}
      type="button"
      className="photo-frame glass-frame"
      aria-label={`${name}. Break the glass again`}
      onClick={() => setHits(hits + 1)}
    >
      <img src={src} alt={name} />

      {/* A new key puts a fresh pane in place */}
      <span key={hits} className={seen ? "glass breaking" : "glass"} aria-hidden="true">
        {SHARDS.map((style, index) => (
          <span key={index} className="shard" style={style} />
        ))}
        <svg className="cracks" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[...CRACKS, ...WEB].map((points) => (
            <polyline key={points} points={points} pathLength="1" />
          ))}
        </svg>
      </span>
    </button>
  );
}

export default PhotoFrame;
