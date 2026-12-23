import { useEffect, useRef } from "react";

const DEPTH = 700; // smaller = stronger 3D effect
const LINKS_PER_POINT = 2;
const SIGNALS = 8; // small orange squares that travel along the lines

// Places the points on a loose grid, so they are spread evenly but look natural.
// Every point has an x, a y and a z (how far away it is).
function makeNetwork(width, height) {
  const gap = 170;
  const points = [];
  for (let y = -height * 0.7; y <= height * 0.7; y += gap) {
    for (let x = -width * 0.7; x <= width * 0.7; x += gap) {
      points.push({
        x: x + (Math.random() - 0.5) * gap,
        y: y + (Math.random() - 0.5) * gap,
        z: (Math.random() - 0.5) * 400,
      });
    }
  }

  // Join each point to its nearest neighbours, without drawing a line twice
  const links = new Map();
  points.forEach((point, a) => {
    points
      .map((other, b) => ({
        b,
        distance: Math.hypot(point.x - other.x, point.y - other.y, point.z - other.z),
      }))
      .filter(({ b }) => b !== a)
      .sort((one, two) => one.distance - two.distance)
      .slice(0, LINKS_PER_POINT)
      .forEach(({ b }) => links.set(`${Math.min(a, b)}-${Math.max(a, b)}`, [a, b]));
  });

  return { points, links: [...links.values()] };
}

function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const wide = window.matchMedia("(min-width: 801px)"); // phones have no room for it
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width, height, network, signals, frame;

    function draw(time) {
      const dark = document.documentElement.dataset.theme === "dark";
      const ink = dark ? "#fff6d6" : "#000000";

      // Turn the whole network a little, back and forth, and as you scroll
      const angle = Math.sin(time / 9000) * 0.18;
      const tilt = Math.sin(window.scrollY / 1500) * 0.15;

      const placed = network.points.map((point) => {
        const x = point.x * Math.cos(angle) + point.z * Math.sin(angle);
        const z = point.z * Math.cos(angle) - point.x * Math.sin(angle);
        const y = point.y * Math.cos(tilt) - z * Math.sin(tilt);
        const size = DEPTH / Math.max(DEPTH + z, 200); // far away = smaller
        return { x: width / 2 + x * size, y: height / 2 + y * size, size };
      });

      // Faint in the middle, where the text is, and clearer near the sides
      const strength = (x) => 0.05 + 0.4 * Math.min(Math.abs((x / width) * 2 - 1), 1) ** 3;

      context.clearRect(0, 0, width, height);
      context.strokeStyle = ink;
      context.fillStyle = ink;

      for (const [a, b] of network.links) {
        const from = placed[a];
        const to = placed[b];
        context.globalAlpha = strength((from.x + to.x) / 2);
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.lineTo(to.x, to.y);
        context.stroke();
      }

      for (const point of placed) {
        const side = 5 * point.size;
        context.globalAlpha = strength(point.x) * 1.6;
        context.fillRect(point.x - side / 2, point.y - side / 2, side, side);
      }

      context.fillStyle = "#ff4d2e";
      for (const signal of signals) {
        const progress = (time / 4000 + signal.start) % 1;
        const from = placed[network.links[signal.link][0]];
        const to = placed[network.links[signal.link][1]];
        const x = from.x + (to.x - from.x) * progress;
        const y = from.y + (to.y - from.y) * progress;
        context.globalAlpha = strength(x) * 2 * Math.sin(progress * Math.PI);
        context.fillRect(x - 3, y - 3, 6, 6);
      }
    }

    function loop(time) {
      draw(time);
      frame = requestAnimationFrame(loop);
    }

    function start() {
      cancelAnimationFrame(frame);
      canvas.hidden = !wide.matches;
      if (!wide.matches) return;

      width = window.innerWidth;
      height = window.innerHeight;
      const sharpness = Math.min(window.devicePixelRatio, 2);
      canvas.width = width * sharpness;
      canvas.height = height * sharpness;
      context.scale(sharpness, sharpness);

      network = makeNetwork(width, height);

      // Signals only use lines near the sides, where they can be seen
      const sideLinks = network.links
        .map((_, index) => index)
        .filter((index) => {
          const { x } = network.points[network.links[index][0]];
          return Math.abs(x) > width * 0.35 && Math.abs(x) < width * 0.5;
        });
      signals = Array.from({ length: SIGNALS }, () => ({
        link: sideLinks[Math.floor(Math.random() * sideLinks.length)] ?? 0,
        start: Math.random(),
      }));

      // People who prefer less motion get a still picture
      if (calm.matches) draw(0);
      else frame = requestAnimationFrame(loop);
    }

    start();
    window.addEventListener("resize", start);
    calm.addEventListener("change", start);

    // A still picture doesn't redraw itself, so redraw it when the theme changes
    const themeWatcher = new MutationObserver(() => {
      if (calm.matches && wide.matches) draw(0);
    });
    themeWatcher.observe(document.documentElement, { attributeFilter: ["data-theme"] });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", start);
      calm.removeEventListener("change", start);
      themeWatcher.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />;
}

export default Background;
