import { useEffect, useRef } from "react";

// How flat a square looks when you see it from above at an angle
const FLATNESS = 0.577;

// Each cube: x and y are places on the screen (0 to 1), size is its width in pixels.
// Big cubes look closer, so they also move more when you scroll.
const CUBES = [
  { x: 0.05, y: 0.42, size: 130 },
  { x: 0.13, y: 0.17, size: 56 },
  { x: 0.02, y: 0.12, size: 74 },
  { x: 0.09, y: 0.78, size: 72 },
  { x: 0.2, y: 0.92, size: 40 },
  { x: 0.36, y: 0.12, size: 30 },
  { x: 0.42, y: 0.85, size: 38 },
  { x: 0.62, y: 0.78, size: 66 },
  { x: 0.72, y: 0.14, size: 44 },
  { x: 0.83, y: 0.9, size: 40 },
  { x: 0.91, y: 0.2, size: 96 },
  { x: 0.98, y: 0.46, size: 48 },
  { x: 0.94, y: 0.76, size: 136 },
];

// Every colour is [red, green, blue]. "left" and "right" are the cube's sides.
const COLORS = {
  dark: {
    sky: ["#2d303a", "#15161b", "#0c0d10"],
    top: [[112, 116, 130], [52, 54, 64]],
    left: [[56, 58, 69], [20, 21, 26]],
    right: [[17, 18, 22], [8, 8, 11]],
    edge: "rgba(215, 222, 240, 0.55)",
    shadow: "0, 0, 0",
    shadowStrength: 0.6,
    steps: ["#4b4e59", "#33353e", "#41444e", "#24262d", "#363943"],
    walls: ["#24262c", "#0d0e11"],
  },
  light: {
    sky: ["#fffbee", "#fff6d6", "#fdf0c8"],
    top: [[255, 255, 255], [255, 249, 230]],
    left: [[250, 240, 212], [240, 228, 194]],
    right: [[228, 215, 180], [214, 199, 160]],
    edge: "rgba(255, 255, 255, 1)",
    shadow: "110, 90, 40",
    shadowStrength: 0.2,
    steps: ["#fffdf4", "#f7ecc9", "#fffaea", "#faf0d0", "#fffbed"],
    walls: ["#f8ecc6", "#efe0b2"],
  },
};

// Mixes two colours: amount 0 gives the first one, 1 gives the second one
function mix(one, two, amount) {
  return one.map((value, i) => value + (two[i] - value) * amount);
}

function shade(context, x1, y1, x2, y2, from, to) {
  const gradient = context.createLinearGradient(x1, y1, x2, y2);
  gradient.addColorStop(0, from);
  gradient.addColorStop(1, to);
  return gradient;
}

function fillShape(context, corners, fill) {
  context.beginPath();
  corners.forEach(([x, y]) => context.lineTo(x, y));
  context.closePath();
  context.fillStyle = fill;
  context.fill();
}

// The part that never moves: the sky and the big stepped platform
function drawPlatform(context, width, height, colors) {
  const sky = context.createLinearGradient(0, 0, 0, height);
  colors.sky.forEach((color, i) => sky.addColorStop(i / 2, color));
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  const x = width / 2;
  const y = height * 0.58;
  const reach = Math.max(width * 0.46, 400);

  // The two walls below the platform
  const [near, far] = colors.walls;
  const front = y + reach * FLATNESS;
  fillShape(
    context,
    [[x - reach, y], [x, front], [x, front + height], [x - reach, y + height]],
    shade(context, x - reach, 0, x, 0, near, far)
  );
  fillShape(
    context,
    [[x, front], [x + reach, y], [x + reach, y + height], [x, front + height]],
    far
  );

  // The steps, from the outside to the middle
  [1, 0.95, 0.93, 0.76, 0.46].forEach((scale, i) => {
    const w = reach * scale;
    const h = w * FLATNESS;
    fillShape(
      context,
      [[x, y - h], [x + w, y], [x, y + h], [x - w, y]],
      shade(context, x, y - h, x, y + h, colors.steps[i], colors.walls[0])
    );
  });
}

// A soft shadow. It gets smaller and lighter when the cube floats higher.
function drawShadow(context, x, y, size, lift, colors) {
  context.save();
  context.translate(x, y);
  context.scale(1, FLATNESS);
  const radius = size * (0.85 - lift * 0.15);
  const strength = colors.shadowStrength * (0.8 - lift * 0.2);
  const blur = context.createRadialGradient(0, 0, 0, 0, 0, radius);
  blur.addColorStop(0, `rgba(${colors.shadow}, ${strength})`);
  blur.addColorStop(1, `rgba(${colors.shadow}, 0)`);
  context.fillStyle = blur;
  context.fillRect(-radius, -radius, radius * 2, radius * 2);
  context.restore();
}

function drawCube(context, x, y, size, turn, colors) {
  const radius = size / 2;
  const tall = size * 0.56;
  const top = y - tall / 2;

  // The four corners of the top, turned by "turn"
  const corners = [0, 1, 2, 3].map((i) => {
    const angle = turn + (i * Math.PI) / 2;
    return [x + Math.cos(angle) * radius, top + Math.sin(angle) * radius * FLATNESS];
  });

  // Draw only the sides that face us. Light comes from the left.
  corners.forEach((corner, i) => {
    const next = corners[(i + 1) % 4];
    const facing = turn + (i * Math.PI) / 2 + Math.PI / 4;
    if (Math.sin(facing) <= 0) return;

    const amount = (Math.cos(facing) + 1) / 2; // 0 = faces left, 1 = faces right
    const [from, to] = [0, 1].map((n) => `rgb(${mix(colors.left[n], colors.right[n], amount)})`);
    fillShape(
      context,
      [corner, next, [next[0], next[1] + tall], [corner[0], corner[1] + tall]],
      shade(context, 0, top, 0, top + tall + radius * FLATNESS, from, to)
    );
  });

  fillShape(
    context,
    corners,
    shade(context, x + radius, top - radius, x - radius, top + radius, ...colors.top.map((c) => `rgb(${c})`))
  );

  // A thin line of light around the top
  context.strokeStyle = shade(context, x + radius * 0.6, top - radius * 0.5, x, top, colors.edge, "transparent");
  context.stroke();
}

function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const platform = document.createElement("canvas");
    const wide = window.matchMedia("(min-width: 801px)"); // phones have no room for it
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width, height, colors, frame;
    let scroll = window.scrollY;

    function draw(time) {
      const zoom = Math.min(Math.max(width / 1366, 0.75), 1.5);
      scroll += (window.scrollY - scroll) * 0.1; // follow the scroll smoothly

      context.drawImage(platform, 0, 0, width, height);

      const placed = CUBES.map((cube, i) => {
        const size = cube.size * zoom;
        const lift = Math.sin(time / 1900 + i * 1.7); // -1 = low, 1 = high

        // Cubes that leave at the top come back in at the bottom
        const room = height + size * 4;
        const moved = cube.y * height - scroll * (cube.size / 900);
        const ground = ((((moved + size * 2) % room) + room) % room) - size * 2;

        return {
          x: cube.x * width,
          y: ground - lift * size * 0.14,
          ground: ground + size * 1.05,
          size,
          lift,
          turn: Math.sin(time / 5200 + i * 2.3) * 0.6,
        };
      });

      placed.forEach((c) => drawShadow(context, c.x, c.ground, c.size, c.lift, colors));
      placed.forEach((c) => drawCube(context, c.x, c.y, c.size, c.turn, colors));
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
      colors = COLORS[document.documentElement.dataset.theme === "dark" ? "dark" : "light"];

      const sharpness = Math.min(window.devicePixelRatio, 2);
      for (const each of [canvas, platform]) {
        each.width = width * sharpness;
        each.height = height * sharpness;
        each.getContext("2d").scale(sharpness, sharpness);
      }
      drawPlatform(platform.getContext("2d"), width, height, colors);

      // People who prefer less motion get a still picture
      if (calm.matches) draw(0);
      else frame = requestAnimationFrame(loop);
    }

    start();
    window.addEventListener("resize", start);
    calm.addEventListener("change", start);

    // Use the other colours when the theme changes
    const themeWatcher = new MutationObserver(start);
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
