import { Canvas } from "@react-three/fiber";
import { XR } from "@react-three/xr";

const VRCanvas = ({ children }) => {
  return (
    <Canvas camera={{ position: [0, 0, 0.1] }}>
      <XR>{children}</XR>
    </Canvas>
  );
};

export default VRCanvas;
