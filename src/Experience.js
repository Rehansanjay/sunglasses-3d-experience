import { Canvas, useFrame } from "@react-three/fiber";
import { ScrollControls, useScroll, Environment } from "@react-three/drei";
import { useRef } from "react";
import Sunglasses from "./Sunglasses";

function CameraRig({ product }) {
  const scroll = useScroll();

  useFrame((state) => {
    const t = scroll.offset;

    state.camera.position.z = 6 - t * 1.6;
    state.camera.position.y = 0.6 + t * 0.3;
    state.camera.position.x = Math.sin(t * Math.PI) * 0.4;

    state.camera.lookAt(0, -0.3, 0);

    if (product.current) {
      product.current.rotation.y = Math.PI * 0.9 + t * Math.PI;
    }
  });

  return null;
}

export default function Experience() {
  const productRef = useRef();

  return (
    <Canvas
      shadows
      camera={{ position: [0, 0.6, 6], fov: 45 }}
      style={{ width: "100vw", height: "100vh" }}
    >
      <color attach="background" args={["#e8e1d6"]} />

      <Environment preset="studio" />

      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 6, 6]} intensity={1.4} castShadow />
      <directionalLight position={[-4, 3, 5]} intensity={0.7} />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.4, 0]}
        receiveShadow
      >
        <planeGeometry args={[8, 8]} />
        <shadowMaterial opacity={0.22} />
      </mesh>

      <ScrollControls pages={3} damping={0.18}>
        <CameraRig product={productRef} />
        <Sunglasses ref={productRef} />
      </ScrollControls>
    </Canvas>
  );
}
