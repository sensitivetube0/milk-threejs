import { useGLTF } from "@react-three/drei"
import { useGSAP } from "@gsap/react"
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFillingStore } from "@/stores/filling";

gsap.registerPlugin(ScrollTrigger,useGSAP);


type Props = {}

export function Tap({}: Props) {
    const model = useGLTF('./tap.glb') as any



  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".main-div-scroll",
        start: "top top",
        endTrigger: ".scroll-span",
        end: "bottom top",
        scrub: .5,
        // markers:true,
      },
    })
   
    tl
    .to(model.scene.position, { y: 6.5, duration: .3, ease:'power1.in' })
    //we push it above off screen when the above animation is done

    //we stop filling when the tap goes above the screen in the hero section
    
  })

  return (
    <group scale={[0.05,0.25,0.05]} position={[-0.04,.55,0]}>
        <primitive object={model.scene}/>
    </group>
  )
}