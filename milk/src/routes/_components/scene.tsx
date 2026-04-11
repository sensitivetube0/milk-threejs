import { Environment, OrbitControls, PresentationControls } from "@react-three/drei";
import { Perf } from "r3f-perf";
import { Bottle } from "@/components/bottle";

export function Scene(){


    return(
        <>
              <Environment files='./city.jpg'background/>
      <Perf position="top-left" />
      <ambientLight intensity={0.5} />
    <OrbitControls target={[0.41, -1.7, -0.15]}makeDefault />
    
     {/* <CameraDebugger /> */}
      <pointLight position={[0, 10, 0]}intensity={6} />
      <PresentationControls
  global
  snap={true}
  // rotation={[0, 0.3, 0]}
  polar={[-Math.PI / 3, Math.PI / 3]} // Limit vertical tilt
  azimuth={[-Math.PI / 1, Math.PI / 5]} // Limit horizontal turn
>
      <Bottle/>
      </PresentationControls>
      </>
    )
}
