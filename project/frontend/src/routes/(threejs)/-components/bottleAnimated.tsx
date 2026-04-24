import { useRef, useState } from "react";
import * as THREE from 'three'
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { useSceneReadyStore } from "@/stores/sceneReady";
import { Bottle } from "@/components/bottle";
import { Float } from "@react-three/drei";
import { useIsMobile } from "@/hooks/useIsMobile";

gsap.registerPlugin(ScrollTrigger,useGSAP);


export function BottleAnimated(){

   const capRef = useRef<THREE.Group>(null);
   const wholeBottleRef = useRef<THREE.Group>(null);
    const isReady = useSceneReadyStore((state) => state.isReady);
  const isMobile = useIsMobile();
  const isBelow1350 = useIsMobile(1350);
  const isBelow1050 = useIsMobile(1050);
  useGSAP(() => {
    if(!wholeBottleRef.current || !capRef.current)return;
    isReady();
    // this is the animation for the cap, it will move it from left to right and rotate it as we scroll down the page, starting from the hero section and ending at the h3 section
    const mainTl = gsap.timeline({
      scrollTrigger:{
        trigger:'.main-div-scroll',
        endTrigger:'.footer-scroll',
        end:'top bottom',
        start:'top top',
        scrub:true,
        // markers:true,
      }})
    mainTl
    // moves the bottle to the left
    .to(wholeBottleRef.current.position,{y:-1.0,x:isMobile ? 0.0 : isBelow1050 ? 1.1 : isBelow1350 ? 1.75 : 1.9,duration:1.6},'+=.6')
    // rotates the cap onto the bottle
    .fromTo(capRef.current.rotation,{x:Math.PI * 1.2,y:Math.PI * 0.5,z:0},{x:0,y:0,z:0,duration:1.6,ease:'power4.out'},'<')
    //brings bottle back to center
    .to(wholeBottleRef.current.position, { x: 0, z: 0, duration: 2},'>+=1')
    //rotates and moves the bottle offscreen
    .to(wholeBottleRef.current.rotation, { y: Math.PI * 2, duration: 2,ease:'power1.inOut'},'<')
    .fromTo(wholeBottleRef.current.position, {x:0,z:0,y:0},{ y: 4, duration: 2,immediateRender:false},'>+=.2')
    


  })

  return (
    <Float 
      speed={1}
      floatIntensity={.8}
      rotationIntensity={.4}
      >
        <Bottle startingPosition={[0,-1.3,0]} capRef={capRef} wholeBottleRef={wholeBottleRef}/>
      </Float>
  )

}




// const tl = gsap.timeline({
//       scrollTrigger: {
//         // in the hero section
//         trigger: ".hero-text",
//         start: "top top",
//         endTrigger: ".h3-scroll",
//         end: "bottom bottom",
//         scrub: true,
//         preventOverlaps: true,
//         // markers:true,
//       },
//     })
//     tl
//     .from(capRef.current.position, { x: 2.5, y: 0.5, z: 0, duration: 10,immediateRender: false}, 0)
//     .to(wholeBottleRef.current.position,{y:-1.0,x:isMobile ? 0.0 : isBelow1050 ? 1.3 : isBelow1350 ? 1.75 : 1.9,duration:10},0)
//     .to(capRef.current.rotation, { y: Math.PI * 1.4, duration: 1}, '+=1.0')
 
//     const tl2 = gsap.timeline({
//       scrollTrigger: {
//         trigger: ".h2-scroll",
//         endTrigger:'.where-scroll',
//         start: "bottom top",
//         end: "bottom top",
//         scrub: true,
//         preventOverlaps: true,
//         // markers:true,
//       },
//      })
//       tl2
//       .to(wholeBottleRef.current.rotation, { y: Math.PI * 2, duration: 6},0)
//       .to(wholeBottleRef.current.position, { x: 0, z: 0, duration: 6},0)
//       .to(wholeBottleRef.current.position, { y: 4, duration: 10},'>')
//      const footerTl = gsap.timeline({
//       scrollTrigger: {
//         trigger: ".link-scroll",
//         endTrigger: ".footer-scroll",
//         start: "bottom top",
//         end: "bottom bottom",
//         scrub: true,
//         preventOverlaps: true,
//         markers:true,
//       },
//      })

//     footerTl
//   .fromTo(wholeBottleRef.current.position, 
//     { y: 0, x: -3.5 }, // Starting state for THIS timeline
//     { x: -1, y: 0, duration: 10, immediateRender: false }, // Ending state for THIS timeline
//     0
//   )