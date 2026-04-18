import * as THREE from 'three'
import { MilkInABottleShaderMaterial, type MilkInABottleShaderMaterialProps } from "@/shaders/milkInABottleShader"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { useClockStore } from "@/stores/clock"
import { useTexture } from '@react-three/drei'
import { useFillingStore } from '@/stores/filling'

type MilkInABottleProps = {
    geometry:THREE.BufferGeometry
    color?: string
    position?: [number,number,number]
    uTime?: number
}


export function MilkInABottle({geometry,color = '#FDFEF4',position = [0,0,0]}:MilkInABottleProps){ {

    const meshRef = useRef<THREE.Mesh | null>(null)
    const materialRef = useRef<MilkInABottleShaderMaterialProps>(null);
    const setFilledProgress = useFillingStore((state) => state.setFilledProgress);

    const texture = useTexture('./noiseTexture.png') as THREE.Texture; // Load your noise texture
    useFrame((state,delta) => {
        if(!materialRef.current || !meshRef.current)return;

       // should be filling is too unreliable
       const scrollY = window.scrollY;
       const windowHeight = window.innerHeight;
       const scrollProgress = scrollY / windowHeight;


        if(scrollProgress > 0.15){

            return;
        }
        // we dont want to keep updating this as the cream line is based on the uTime also makes it easier to stop the flowing milk when the bottle is full
        if (typeof materialRef.current.uTime === "number" && materialRef.current.uTime < 20.3) {
            materialRef.current.uTime += delta;
            setFilledProgress(delta);
        }
        
    })


    return (
        <mesh geometry={geometry} position={position}ref={meshRef}>
            <milkInABottleShaderMaterial ref={materialRef} uColor={color} uTime={0}  uCreamColor={'#FCEBB6'} /> 
        </mesh>
    )

}
}