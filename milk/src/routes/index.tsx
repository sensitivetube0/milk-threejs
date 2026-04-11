
import { createFileRoute } from '@tanstack/react-router'
import { Scene } from './_components/scene'
import { ViewCanvas } from '@/components/viewCanvas'
import { MainLayout } from '@/components/wrappers/mainLayout'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

gsap.registerPlugin(useGSAP);




export const Route = createFileRoute('/')({ component: App })

function App() {

  const span1 = useRef<HTMLSpanElement>(null);
  const span2 = useRef<HTMLSpanElement>(null);
  const span3 = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if(!span1.current || !span2.current || !span3.current)return;

    const tl = gsap.timeline();
    tl
    .from(span1.current,{y:-1,duration:.3,ease:'power4.out'})

  })



  return (
    
    <MainLayout>
    {/*<ViewCanvas>
      
       <Scene />
     </ViewCanvas> */}
    <div className="w-full place-items-center flex">

      <h1 className='mx-auto grid grid-rows-3 place-items-center md:text-4xl text-center text-3xl'>
      <span ref={span1}>THIS IS</span>
      <span ref={span2}>WHAT MILK</span>
      <span ref={span3}>SHOULD LOOK LIKE</span>


      </h1>
    </div>

    </MainLayout>
  )
}


