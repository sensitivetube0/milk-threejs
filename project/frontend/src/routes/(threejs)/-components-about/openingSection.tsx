
import { Recyclable } from "@/components/svgs/recyclable";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";


gsap.registerPlugin(useGSAP);



export function OpeningSection() {
  const recyclableRef = useRef<SVGSVGElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if(!recyclableRef.current)return;
    const tl = gsap.timeline()
    tl.to(recyclableRef.current, {rotation: 360, duration: 2, ease: 'none'})
    .from(recyclableRef.current, {autoAlpha: 0, duration: 1}, '<+=0.5')
    .from(recyclableRef.current, {scale: 0, duration: 1, ease: 'power1.inOut'}, '<')
    .from(headingRef.current, {autoAlpha: 0, y: 20, duration: 1, ease: 'power1.out'}, '<+=0.5')
    return () => {
      tl.kill();
    }
  })

  return (
    <section className="min-h-screen flex flex-col justify-center justify-self-center bg-linear-to-b dark:from-neutral-800 to-orange-200 w-full bg-primary-300 z-25 relative animate-color">
      <h2 className="max-w-6xl text-xl/10 md:text-3xl/12 text-balance tracking-wide m-4" ref={headingRef}>We use glass bottles to help 
          the environment and to
          ensure a smooth and delightful
          tasting experience for you....
      </h2>
      <div className="w-50 h-50 md:w-80 md:h-80 absolute top-14/24 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-neutral-900 dark:text-neutral-50 opacity-20">
      <Recyclable ref={recyclableRef}/>
      </div>
    </section>
  )
}
