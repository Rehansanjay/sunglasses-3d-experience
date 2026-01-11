import { useGLTF } from "@react-three/drei";
import { forwardRef } from "react";
import { useFrame } from "@react-three/fiber";

const Sunglasses = forwardRef(function Sunglasses(props, ref) {
  const { scene } = useGLTF("/sunglasses.glb");

  scene.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y =
        -0.6 + Math.sin(state.clock.elapsedTime * 0.6) * 0.04;
      ref.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.4) * 0.02;
    }
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={3.2}
      position={[0, -0.6, 0]}
      rotation={[0, Math.PI * 0.9, 0]}
    />
  );
});

export default Sunglasses;
