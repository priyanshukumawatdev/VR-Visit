// import React from "react";

// export default function Hotspot({ position, onClick }) {
//   return (
//     <mesh position={position} onClick={onClick}>
//       <sphereGeometry args={[8, 32, 52]} />
//       <meshBasicMaterial color="orange" />
//     </mesh>
//   );
// }



// import React from "react";
// import { Html } from "@react-three/drei";

// export default function Hotspot({ position, onClick, label }) {
//   return (
//     <group position={position}>
      
//       {/* Red Dot */}
//       <mesh onClick={onClick}>
//         <sphereGeometry args={[15, 32, 32]} />
//         <meshBasicMaterial color="red" />
//       </mesh>

//       {/* Label */}
//       <Html distanceFactor={10}>
//         <div
//           style={{
//             background: "white",
//             padding: "4px 8px",
//             borderRadius: "6px",
//             fontSize: "12px",
//             cursor: "pointer",
//             whiteSpace: "nowrap"
//           }}
//           onClick={onClick}
//         >
//           {label}
//         </div>
//       </Html>

//     </group>
//   );
// }








// import React, { useRef } from "react";
// import { useFrame } from "@react-three/fiber";

// export default function Hotspot({ position, onClick }) {
//   const meshRef = useRef();

//   // Pulse Animation
//   useFrame(({ clock }) => {
//     const scale = 1 + Math.sin(clock.elapsedTime * 3) * 0.3;
//     if (meshRef.current) {
//       meshRef.current.scale.set(scale, scale, scale);
//     }
//   });

//   return (
//     <mesh ref={meshRef} position={position} onClick={onClick}>
//       <sphereGeometry args={[15, 32, 32]} />
//       <meshBasicMaterial color="red" />
//     </mesh>
//   );
// }




import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Hotspot({ position, onClick }) {
  const ref = useRef();

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={ref} position={position} onClick={onClick}>
      <coneGeometry args={[15, 30, 32]} />
      <meshBasicMaterial color="red" />
    </mesh>
  );
}


