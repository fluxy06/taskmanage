import { useRef } from "react";
import { Mesh } from "three";
import { useFrame } from "@react-three/fiber";

export const GlassCube = () => {
  const ref = useRef<Mesh>(null);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x += 0.002;
      ref.current.rotation.y += 0.001;
    }
  });

  return (
    <mesh ref={ref} scale={[2, 2, 2]}>
  <boxGeometry args={[1, 1, 1]} />
  <meshPhysicalMaterial
    color="#a0d8ff"
    transmission={1}
    thickness={0.5}
    roughness={0}
    metalness={0}
    clearcoat={1}
    clearcoatRoughness={0}
    ior={1.45}
    specularIntensity={1}
  />
</mesh>

  );
};
