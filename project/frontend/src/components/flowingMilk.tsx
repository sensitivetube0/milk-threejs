import { MilkShaderMaterial, type MilkShaderMaterialProps } from "@/shaders/milkShader"
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from 'three'

import { useClockStore } from "@/stores/clock";
import { useFillingStore } from "@/stores/filling";




export function FlowingMilk() {

    const materialRef = useRef<MilkShaderMaterialProps>(null);
    const meshRef = useRef<THREE.Mesh>(null);
    // const audio = new Audio('./milkPouring.wav');
    const [render,setRender] = useState(false);


    useFrame(() => {
      const filledProgress = useFillingStore.getState().filledProgress;
      //  we will also use the scroll position to determine when to stop rendering the milk, we want to stop rendering it after a certain point in the scroll or if the filled progress is greater than 20.3 (which means the bottle is full)
     
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const scrollProgress = scrollY / windowHeight;
      // we stop rendering the milk after a certain point in the scroll or if the filled progress is greater than 20.2 (which means the bottle is full)
      if(scrollProgress > 0.15 || filledProgress >= 20.2){
        setRender(false);
        return;
      }
      setRender(true);
    if (!materialRef.current || !meshRef.current) return;
        const currentTime = useClockStore.getState().uTime;


      // Update the time uniform to keep the wiggle moving
     
      materialRef.current.uTime = currentTime;
      
 
        
    
});
   


    return (<>
    {render && <mesh position={[-.04,1,0]} ref={meshRef} scale={[1,2.05,1]} >
            <cylinderGeometry args={[0.03, 0.03, 2.6, 16,16]} />

         <milkShaderMaterial
            ref={materialRef}
            uColor={'#FFFDF5'}
      />
        </mesh>}
        </>
    )


}
