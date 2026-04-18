import { Environment, OrbitControls } from "@react-three/drei";
import { Perf } from "r3f-perf";
import { Tap } from "@/components/tap";
import { FlowingMilk } from "@/components/flowingMilk";
import { SceneClock } from "@/components/sceneClock";

import { BottleAnimated } from "./bottleAnimated";


export function Scene(){

   


    return(
        <>
              <Environment files='./city.jpg'/>
      {/* <Perf position="top-right" /> */}
      <ambientLight intensity={0.5} />
    {/* <OrbitControls makeDefault/> */}
      <SceneClock />
        <Tap/>
        <FlowingMilk/>
        <BottleAnimated/>
      </>
    )
}
