import { Instance, Instances, useGLTF } from "@react-three/drei"
import * as THREE from 'three'
import { MilkInABottle } from "@/components/milkInBottle"

export type bottleProps = {
    count?: number
    scale?:number | [ number, number, number]
    startingPosition?: [number,number,number]
    renderCap?: boolean
    capRef?: React.RefObject<THREE.Group | null>
    wholeBottleRef?: React.RefObject<THREE.Group | null>
    full?:boolean
    uCreamColor?: string
}

// FFFDF5
// FCEBB6
export function Bottle({count = 1,scale = 0.6, startingPosition = [0,0,0], capRef, wholeBottleRef,full = false,uCreamColor = '#fefef4'}: bottleProps){
  const {nodes,materials} = useGLTF('./mooghna.glb') as any
    const items = Array.from({ length: count }, (_, i) => i)
  if(materials['glass']){
    materials['glass'].transparent = true
    materials['glass'].opacity = 0.13
    materials['glass'].visible = true
    materials['glass'].roughness = 0.01
    materials['glass'].metalness = 0.3
    materials['glass'].envMapIntensity = .5
  }


  return (
  <group scale={Array.isArray(scale) ? scale : [scale, scale, scale]} position={startingPosition} ref={wholeBottleRef}>

    <Instances geometry={nodes.bottle_1.geometry} material={materials['glass']}>
  {items.map((_, idx) => (
    <group key={idx} position={[-idx * 1.5, 0, 0]}>
      <Instance />
    </group>
  ))}
</Instances>

  <Instances geometry={nodes.label.geometry}  renderOrder={2}material={materials['label']}frustumCulled={false}>
  {items.map((_, idx) => (
    <group key={idx} position={[-idx * 1.5, 0, 0]}>
      <Instance />
    </group>
  ))}
</Instances>
  <group ref={capRef}>
  <Instances geometry={(nodes.bottle_2).geometry} material={materials['lid']} >
     {items.map((_,idx) => {
      const spacing = -idx * 1.5
      return <group key={idx} position={[spacing,0,0]}>
        <Instance />
      </group>
    })}
  </Instances>
  </group>


{items.map((_,idx) => (
<MilkInABottle 
  geometry={nodes.milk.geometry} 
  color={'#FFFDF5'}
  position={[-1.5 * idx, -0.6, 0]} 
  key={idx}
  full={full}
  uCreamColor={uCreamColor}
/>
))}

  </group>
  );
}