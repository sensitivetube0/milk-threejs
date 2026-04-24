
import { View } from '@react-three/drei/web/View'
import { Environment } from '@react-three/drei'
import { Bottle } from '@/components/bottle'
import { Heart } from '@/components/svgs/heart'
import { useRef } from 'react'
import * as THREE from 'three'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger,useGSAP)


export function BottleSection() {
    const heartRef = useRef<HTMLDivElement>(null)
    const bottleRef = useRef<THREE.Group>(null)

    useGSAP(() => {
        if (!heartRef.current || !bottleRef.current)return;

        const bottleTl = gsap.timeline({
          scrollTrigger: {
                trigger: '.bottle-section-scroll',
                start: '35% 80%',
                end: 'bottom 90%',
                scrub: true,
                // markers: true,
            }
        })
         // rotates the bottle
        bottleTl.from(bottleRef.current.rotation,{y:Math.PI * 2})

        const heartTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.bottle-section-scroll',
                start: '10% 80%',
                end: '40% 20%',
                scrub: true,
                // markers: true,
            }
        })
        // makes the heart pulsate scale in and out
        heartTl
        .to(heartRef.current, {scale: 1.5, ease:'bounce.inOut',duration:1},'<')
        .to(heartRef.current, {scale: 1, ease: 'power1.inOut',duration:1.2}, '+=0.2')
        .to(heartRef.current, {scale: 1.5, ease: 'power1.inOut',duration:1}, '+=0.2')
        .to(heartRef.current, {scale: 1, ease: 'power1.inOut',duration:1.3}, '>')
        .to(heartRef.current, {scale: 1.5, ease: 'power1.inOut',duration:1.1}, '+=0.2')
        .to(heartRef.current, {scale: 1, ease: 'power1.inOut',duration:1.2}, '>')
        .to(heartRef.current, {scale: 1.5, ease: 'power1.inOut',duration:1.1}, '+=0.2')
        .to(heartRef.current, {scale: 1, ease: 'power1.inOut',duration:1}, '>')
        // makes the heart fade in
        .fromTo(heartRef.current,{autoAlpha:.05},{autoAlpha:1,ease:'power2.inOut',duration:8},0)


       
        
        



      }, [heartRef.current,bottleRef.current]);


    return(
        
        <section className="z-50 relative min-h-[150vh] bottle-section-scroll">
      <h2 className="absolute z-170 text-2xl/relaxed md:text-5xl/loose font-bold text-white top-1/8 md:top-1/6 text-balance tracking-wide px-8">
            simply pick up a bottle for yourself
            and
            enjoy the wholehearted taste of our
            milk
            </h2>
      <div className="md:w-40 w-28 absolute z-55 top-2/9 md:top-4/9 left-1/7 text-red-600 opacity-100"ref={heartRef}>
      <Heart/>
      </div>
      <View className="absolute z-55 inset-0 h-full w-full top-0">
            <Bottle full={true} startingPosition={[0,-1.3,0]}scale={0.55} uCreamColor='#FFFDF5'wholeBottleRef={bottleRef}></Bottle>
              <Environment files='./city.jpg'/>
        </View>
        <div className="relative min-h-[150vh] z-25 dark:bg-neutral-900 bg-primary-700 flex flex-col items-center justify-center text-center animate-color animate-color"> 
            
        </div>
        </section>
        
    )

}
