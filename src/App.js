import { Canvas } from "@react-three/fiber";
import PanoramaViewer from "./components/PanoramaViewer";

export default function App() {
  return (
    <div style={{ height: "100vh" }}>
      <Canvas camera={{ position: [0, 0, 0.1] }}>
        <PanoramaViewer />
      </Canvas>
    </div>
  );
}
