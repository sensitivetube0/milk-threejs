// import { View } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";


type ViewCanvasProps = {
    children: React.ReactNode,
    eventSource?: React.RefObject<HTMLElement>,
    eventPrefix?: 'offset' | 'client' | 'page' | 'screen' 
    styles?: React.CSSProperties
}

export function ViewCanvas({children,styles,eventSource,eventPrefix}: ViewCanvasProps) {
   return( <Canvas
    dpr={[1, 1.5]}
    shadows={false}
    gl={{alpha:true}}
    className='threejs'
    eventSource={eventSource}
    eventPrefix={eventPrefix}
    style={{width:'100vw',top:0,left:0,
        inset:0,
        // height:'100vh',
        position:'fixed',
        zIndex:55,
        pointerEvents:'none',
        overflow:'hidden',
        ...styles
    }}
    
    camera={{ position: [-0.14, -0.038, 3.918],near:0.1,far:100,fov:50 }}
    >
        {children}
    </Canvas>
   )
}