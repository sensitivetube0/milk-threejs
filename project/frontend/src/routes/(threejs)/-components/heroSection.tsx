import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";
import { useSceneReadyStore } from "@/stores/sceneReady";

export function HeroSection(){
   const span1 = useRef<HTMLSpanElement>(null);
    const span2 = useRef<HTMLSpanElement>(null);
    const span3 = useRef<HTMLSpanElement>(null);
    const ready = useSceneReadyStore((state) => state.ready);
  


    useGSAP(() => {
      if(!span1.current || !span2.current || !span3.current)return;
      
      if(!ready)return;
  
      const tl = gsap.timeline();
      tl
      .set('.hero-text',{opacity:1})
      .from(span1.current,{scale:4,duration:.3,ease:'power4.out',opacity:0})
      .from(span2.current,{scale:4,duration:.3,ease:'power4.out',opacity:0}, '-=.2')
      .from(span3.current,{scale:4,duration:.3,ease:'power4.out',opacity:0}, '-=.2')
    },{dependencies:[ready]})

  return(
    <section className="w-full place-items-center flex relative z-60 min-h-screen md:translate-y-0 -translate-y-3.5">

      <h1 className='mx-auto flex flex-col gap-1.5 place-items-center md:text-5xl text-center text-3xl hero-text opacity-0 min-h-[90vh] '>
      <span ref={span1}>THIS IS</span>
      <span ref={span2}>WHAT MILK</span>
      <span className='scroll-span'ref={span3}>SHOULD LOOK LIKE</span>
      </h1>
    </section>
  )

}

