import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

// Same palette as brutalism.css
const COLORS = ["#ffe14d", "#ff8fc7", "#7cc4ff", "#7dffa0", "#ff4d2e"];

// Each shape: what it is, which side of the screen it floats on,
// how far down the page it sits (more negative = further down),
// its size, its colour from the palette, and how fast it spins.
const shapes = [
  { type: "box", side: "left", y: 1.6, scale: 0.55, color: 0, speed: 0.4 },
  { type: "octa", side: "right", y: -0.5, scale: 0.65, color: 1, speed: 0.5 },
  { type: "torus", side: "left", y: -2.6, scale: 0.6, color: 2, speed: 0.45 },
  { type: "cone", side: "right", y: -4.7, scale: 0.55, color: 3, speed: 0.4 },
  { type: "box", side: "left", y: -6.8, scale: 0.65, color: 4, speed: 0.5 },
  { type: "ico", side: "right", y: -8.9, scale: 0.6, color: 0, speed: 0.45 },
  { type: "torus", side: "left", y: -11.0, scale: 0.55, color: 1, speed: 0.4 },
  { type: "octa", side: "right", y: -13.1, scale: 0.65, color: 2, speed: 0.5 },
  { type: "box", side: "left", y: -15.2, scale: 0.6, color: 3, speed: 0.45 },
  { type: "cone", side: "right", y: -17.3, scale: 0.55, color: 4, speed: 0.4 },
  { type: "ico", side: "left", y: -19.4, scale: 0.65, color: 0, speed: 0.5 },
  { type: "box", side: "right", y: -21.5, scale: 0.6, color: 1, speed: 0.45 },
];

// Builds the 3D shape itself (its "geometry")
function makeGeometry(type) {
  switch (type) {
    case "octa":
      return new THREE.OctahedronGeometry(0.9);
    case "torus":
      return new THREE.TorusGeometry(0.7, 0.3, 8, 16);
    case "cone":
      return new THREE.ConeGeometry(0.8, 1.4, 4);
    case "ico":
      return new THREE.IcosahedronGeometry(0.9);
    default:
      return new THREE.BoxGeometry(1.3, 1.3, 1.3);
  }
}

function Shape({ type, side, y, scale, color, speed }) {
  const ref = useRef();
  // viewport.width is how wide the screen is in 3D units, so the shapes
  // stay in the empty side margins and never sit behind your text
  const { viewport } = useThree();
  const edge = viewport.width / 2 - 0.6;
  const x = side === "left" ? -edge : edge;
  // useMemo builds the geometry once instead of on every frame
  const geometry = useMemo(() => makeGeometry(type), [type]);

  // useFrame runs on every frame (about 60 times a second)
  useFrame((state, delta) => {
    ref.current.rotation.x += delta * speed;
    ref.current.rotation.y += delta * speed * 0.7;
    ref.current.position.y =
      y + Math.sin(state.clock.elapsedTime * speed * 2 + y) * 0.25;
  });

  return (
    <mesh ref={ref} position={[x, y, 0]} scale={scale} geometry={geometry}>
      <meshLambertMaterial color={COLORS[color]} flatShading />
      {/* the black outline that gives the brutalist look:
          it draws only the sharp edges of the same geometry */}
      <lineSegments>
        <edgesGeometry args={[geometry]} />
        <lineBasicMaterial color="#000000" />
      </lineSegments>
    </mesh>
  );
}

// Moves every shape up as you scroll, which makes the background
// feel like it has depth. Raise or lower 0.004 to speed up or slow down.
function ScrollRig({ children }) {
  const ref = useRef();

  useFrame(() => {
    ref.current.position.y = window.scrollY * 0.004;
  });

  return <group ref={ref}>{children}</group>;
}

function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={2.2} />
      <directionalLight position={[3, 5, 6]} intensity={1.8} />

      <ScrollRig>
        {shapes.map((shape, index) => (
          <Shape key={index} {...shape} />
        ))}
      </ScrollRig>
    </Canvas>
  );
}

export default Scene;
