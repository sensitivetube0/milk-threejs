import { Environment, OrbitControls } from "@react-three/drei";

import { Tap } from "@/components/tap";
import { FlowingMilk } from "@/components/flowingMilk";
import { SceneClock } from "@/components/sceneClock";

import { BottleAnimated } from "./bottleAnimated";


export function Scene(){

   


    return(
        <>
              <Environment files='./city.jpg'/>
      <ambientLight intensity={0.5} />
      <SceneClock />
      {/* <OrbitControls makeDefault></OrbitControls> */}
        <Tap/>
        <FlowingMilk/>
        <BottleAnimated/>
      </>
    )
}
