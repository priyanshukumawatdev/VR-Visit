import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const RoomSphere = ({ image }) => {
  const texture = useTexture(image);

  return (
    <mesh>
      <sphereGeometry args={[50, 60, 40]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  );
};

export default RoomSphere;
