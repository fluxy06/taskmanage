import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { GlassCube } from "./glassCube";

interface CubeSceneProps {
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const CubeScene: React.FC<CubeSceneProps> = ({ width = 300, height = 300, style }) => {
  return (
    <div
      style={{
        width: `${width}px`,
        height: `${height}px`,
        ...style,
      }}
    >
      <Canvas
        style={{ width: "100%", height: "100%" }}
        camera={{ position: [3, 3, 3], fov: 50 }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <GlassCube />
        <Environment preset="city" /> {/* HDRI для реалистичных отражений */}
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
};
