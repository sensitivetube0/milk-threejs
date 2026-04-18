import { Link } from "@tanstack/react-router";





export function WhereToFindUsSection(){


  return(
    <div className="w-full flex-col flex gap-12 z-10 relative text-balance p-2 my-16 min-h-screen"id='#locations'>
      <h2 className="text-2xl md:text-4xl font-bold where-scroll bg-secondary p-2">Where you can find us</h2>
      <div className="flex gap-36 flex-col md:flex-row items-center justify-center text-lg">
      <a 
      href="https://www.google.com/maps/place/Moo'ghna+Milk/@52.9658749,-8.2120114,9.5z/data=!4m6!3m5!1s0x485b135e2219fa5d:0x2a3385aaf1334d67!8m2!3d52.8292543!4d-8.9968161!16s%2Fg%2F11svt548jr?entry=ttu&g_ep=EgoyMDI0MTIwOS4wIKXMDSoASAFQAw%3D%3D"
      target="_blank"
      rel="noreferrer"
      className="bg-secondary-400 dark:bg-secondary-900 text-primary p-2 rounded hover:bg-sky-50 dark:hover:bg-sky-900 hover:-translate-y-0.5"
      >Kilrush Road, Ennis</a>
      <a 
      href="https://www.google.com/maps/place/Moo'ghna+Milk/@52.9392076,-9.2963307,17z/data=!3m1!4b1!4m6!3m5!1s0x485b05d7b5ae09b9:0xad18168d10c8db2d!8m2!3d52.9392076!4d-9.2963307!16s%2Fg%2F11vc7wc9zk?entry=ttu&g_ep=EgoyMDI0MTIwOS4wIKXMDSoASAFQAw%3D%3D"
      target="_blank"
      rel="noreferrer"
      className="bg-secondary-400 dark:bg-secondary-900 text-primary p-2 rounded hover:bg-sky-50 dark:hover:bg-sky-900 hover:-translate-y-0.5"
      >Lahinch Road, Ennistymon</a>
      <a 
      href="https://www.google.com/maps/place/Moo'ghna+Milk/@52.6611781,-9.3393915,11z/data=!4m6!3m5!1s0x485b03d4d34d1649:0x8fbedcbba548bf36!8m2!3d52.6414936!4d-9.4870879!16s%2Fg%2F11tdnlm6w5?entry=ttu&g_ep=EgoyMDI2MDQxNS4wIKXMDSoASAFQAw%3D%3D"
      target="_blank"
      rel="noreferrer"
      className="bg-secondary-400 dark:bg-secondary-900 text-primary p-2 rounded hover:bg-sky-50 dark:hover:bg-sky-900 hover:-translate-y-0.5 link-scroll"
      
      >Fahy's Road, Kilrush</a>
    </div>
    
    </div>

  )


}