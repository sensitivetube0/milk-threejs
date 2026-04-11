import { View } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";


export function ViewCanvas({children}:{children: React.ReactNode}){
   return( <Canvas
    dpr={[1, 1]}
    shadows={false}
    className='threejs'
    style={{width:'100%',height:'100%',background: '#ffffff',top:0,left:0,position:'absolute' }}
    camera={{ position: [-0.14, -0.038, 3.918],near:0.1,far:100,fov:50 }}
    >
        {children}
    </Canvas>
   )
}