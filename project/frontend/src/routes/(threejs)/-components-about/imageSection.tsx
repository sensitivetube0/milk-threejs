import { FarmImage } from "@/components/farmImage"
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {}

export default function ImageSection({}: Props) {

    const farmImageRef = useRef<HTMLDivElement>(null);
    useGSAP(() => {
        if(!farmImageRef.current)return;
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: farmImageRef.current,
                start: 'top 80%',
                end: 'top 20%',
                scrub: true,
                // markers:true
            }
        })
        tl.from(farmImageRef.current,{y: 1, autoAlpha: 0, duration: 1, ease: 'power1.out'})

       
        return () => {
            tl.kill();
        }
    })

  return (
    <section className="h-screen sticky top-0 z-20">

    <FarmImage className="w-full h-full opacity-100 rounded-2xl" farmImageRef={farmImageRef}/>
      <div className="absolute inset-0 bg-linear-to-t to-orange-200  from-primary-300/75 dark:from-neutral-800/75"></div>
    <h2 className="absolute top-1/2 left-1/2 text-2xl text-blue-950 transform -translate-x-1/2 -translate-y-1/2 tracking-wide header-farm-scroll">We believe in making our milk
    the greatest investment you will 
    ever make.</h2>
    <p className="absolute top-6/10 left-1/2 text-lg text-blue-950 transform -translate-x-1/2 -translate-y-1/2 tracking-wide">Through 6 generations of dedication and care, we ensure the highest quality milk for your family.</p>
    </section>
  )
}