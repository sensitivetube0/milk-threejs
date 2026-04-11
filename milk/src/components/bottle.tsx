import { Instance, Instances, useGLTF } from "@react-three/drei"
import * as THREE from 'three'


export function Bottle({count = 1}:{count?: number}){

  const {nodes,materials} = useGLTF('./mooghna.glb') as any
    const items = Array.from({ length: count }, (_, i) => i)

  return (
  <group scale={[0.2, 0.2, 0.2]}>

  <Instances geometry={nodes.bottle_1.geometry}  renderOrder={2}>
  <meshStandardMaterial 
    {...materials['label']} 
  />
  {items.map((_, idx) => (
    <group key={idx} position={[-idx * 1.5, 0, 0]}>
      <Instance />
    </group>
  ))}
</Instances>
  <Instances geometry={(nodes.bottle_2 as THREE.Mesh).geometry} material={materials['glass']} >
     {items.map((_,idx) => {
      const spacing = -idx * 1.5
      return <group key={idx} position={[spacing,0,0]}>
        <Instance />
      </group>
    })}
  </Instances>
  <Instances geometry={(nodes.bottle_3 as THREE.Mesh).geometry} material={materials['lid']} >
         {items.map((_,idx) => {
      const spacing = -idx * 1.5
      return <group key={idx} position={[spacing,0,0]}>
        <Instance />
      </group>
    })}
  </Instances>

{items.map((_,idx) => (
<mesh 
  geometry={nodes.milk.geometry} 
  material={materials['milk']}
  position={[-1.5 * idx, -0.6, 0]} 
/>
))}

  </group>
  );
}