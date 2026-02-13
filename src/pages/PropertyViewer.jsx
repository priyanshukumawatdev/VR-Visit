import VRCanvas from "../vr/core/VRCanvas";
import RoomSphere from "../vr/components/RoomSphere";
import { VRButton } from "@react-three/xr";

const PropertyViewer = () => {
  return (
    <>
      <VRButton />
      <VRCanvas>
        <RoomSphere image="/assets/images/living.jpg" />
      </VRCanvas>
    </>
  );
};

export default PropertyViewer;
