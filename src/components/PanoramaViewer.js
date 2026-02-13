import { Sphere, OrbitControls } from "@react-three/drei";
import { useState, useEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import propertyData from "../data/propertyData";
import Hotspot from "./Hotspot";

export default function PanoramaViewer() {
  const [currentRoom, setCurrentRoom] = useState("living");
  const { camera } = useThree();

  const room = propertyData.rooms[currentRoom];
  const texture = new THREE.TextureLoader().load(room.image);

  //  Set default view when component loads
  useEffect(() => {
    camera.fov = 120; // default full room view
    camera.updateProjectionMatrix();
  }, [camera, currentRoom]);

  //  Scroll Zoom Control
useEffect(() => {
  const handleWheel = (e) => {
    camera.fov += e.deltaY * 0.05;

    // 👇 Increase max value
    camera.fov = Math.max(25, Math.min(120, camera.fov));

    camera.updateProjectionMatrix();
  };

  window.addEventListener("wheel", handleWheel);
  return () => window.removeEventListener("wheel", handleWheel);
}, [camera]);


  return (
    <>
      <Sphere args={[500, 60, 40]}>
        <meshBasicMaterial map={texture} side={THREE.BackSide} />
      </Sphere>

      {room.hotspots.map((spot, index) => (
        <Hotspot
          key={index}
          position={spot.position}
          label={spot.target}
          onClick={() => setCurrentRoom(spot.target)}
        />
      ))}

      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}
