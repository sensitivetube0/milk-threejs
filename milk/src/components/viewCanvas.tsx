// import { View } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";


export function ViewCanvas({children}:{children: React.ReactNode}){
   return( <Canvas
    dpr={[1, 1.5]}
    shadows={false}
    gl={{alpha:true}}
    className='threejs'
    style={{width:'100vw',top:0,left:0,position:'fixed',
        inset:0,
        // height:'100vh',
        // zIndex:10,
        pointerEvents:'none',
        overflow:'hidden',
    }}
    
    camera={{ position: [-0.14, -0.038, 3.918],near:0.1,far:100,fov:50 }}
    >
        {children}
    </Canvas>
   )
}