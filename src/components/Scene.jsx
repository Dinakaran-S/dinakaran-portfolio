import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";

// Same palette as brutalism.css
const COLORS = ["#ffe14d", "#ff8fc7", "#7cc4ff", "#7dffa0", "#ff4d2e"];

// Each shape: what it is, where it sits [x, y, z], its size,
// which colour from the palette, and how fast it spins.
// y goes DOWN the page: the further down, the more negative.
const shapes = [
  { type: "box", position: [-5.5, 2.2, -2], scale: 1.1, color: 0, speed: 0.3 },
  { type: "octa", position: [5.5, 0.5, -3], scale: 1.0, color: 1, speed: 0.4 },
  { type: "torus", position: [-6, -3.5, -2], scale: 1.0, color: 2, speed: 0.35 },
  { type: "cone", position: [6, -5.5, -2], scale: 1.0, color: 3, speed: 0.3 },
  { type: "box", position: [-5, -8, -3], scale: 0.9, color: 4, speed: 0.4 },
  { type: "ico", position: [5.5, -10.5, -2], scale: 1.0, color: 0, speed: 0.3 },
  { type: "torus", position: [-6, -13, -3], scale: 1.1, color: 1, speed: 0.35 },
  { type: "octa", position: [5, -15.5, -2], scale: 1.0, color: 2, speed: 0.4 },
  { type: "box", position: [-5.5, -18, -2], scale: 1.0, color: 3, speed: 0.3 },
  { type: "cone", position: [6, -20.5, -3], scale: 1.1, color: 4, speed: 0.35 },
  { type: "ico", position: [-5, -23, -2], scale: 0.9, color: 0, speed: 0.4 },
  { type: "box", position: [5.5, -25.5, -3], scale: 1.0, color: 1, speed: 0.3 },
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

function Shape({ type, position, scale, color, speed }) {
  const ref = useRef();
  // useMemo builds the geometry once instead of on every frame
  const geometry = useMemo(() => makeGeometry(type), [type]);

  // useFrame runs on every frame (about 60 times a second)
  useFrame((state, delta) => {
    ref.current.rotation.x += delta * speed;
    ref.current.rotation.y += delta * speed * 0.7;
    ref.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * speed + position[0]) * 0.3;
  });

  return (
    <mesh ref={ref} position={position} scale={scale} geometry={geometry}>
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
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 5, 6]} intensity={1.4} />

      <ScrollRig>
        {shapes.map((shape, index) => (
          <Shape key={index} {...shape} />
        ))}
      </ScrollRig>
    </Canvas>
  );
}

export default Scene;
