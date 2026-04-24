import { Logo } from "@/components/svgs/logo"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react"
import { Link } from "@tanstack/react-router";

gsap.registerPlugin(useGSAP,ScrollTrigger)

export function Footer(){

    useGSAP(() => {
            const footerTl = gsap.timeline({
              scrollTrigger:{
                trigger:'.footer-scroll',
                end:'bottom bottom',
                start:'top bottom',
                scrub:true,
                toggleActions: "play none none none",
              }
            })
            footerTl
            .to('.logo-scroll',{
              opacity:.9,
              duration:1,ease:'power2.in'
            },'<')
    })


    return <footer className="bg-secondary-700 dark:bg-secondary-900 text-primary px-4 min-h-screen footer-scroll grid md:flex-row md:pb-0 md:pt-28 gap-12 w-full md:grid-cols-5 grid-rows-auto place-items-center py-28 relative z-60">
  
        <nav className="flex flex-col gap-12 tracking-wider">
            <h4 aria-label="footer navigation">Navigation</h4>
            <Link to='/' hash='#locations' className="opacity-80 hover:opacity-100 cursor-pointer">Locations</Link>
            <Link to='/recipes' className="opacity-80 hover:opacity-100 cursor-pointer">Recipes</Link>
            <Link to='/about' className="opacity-80 hover:opacity-100 cursor-pointer">About us</Link> 
        </nav>
        
        <div className="flex flex-col gap-12 tracking-wider">
            <h4>Contact</h4>
            <div className="opacity-80 hover:opacity-100 cursor-pointer">Placeholder</div>
            <div className="opacity-80 hover:opacity-100 cursor-pointer">Placeholder</div>

        </div>
            <div className="w-30 h-30 mt-5 opacity-30 logo-scroll hidden md:block">
        <Logo />
            </div>
            {/* placeholder div just to take up a col on md devices */}
            <div className="hidden"></div>
            <div className="flex flex-col gap-12 tracking-wider">
                <h4>Follow</h4>
                 <div className="opacity-85 hover:opacity-100 cursor-pointer">Instagram</div>
                  <div className="opacity-85 hover:opacity-100 cursor-pointer">Facebook</div>
                   <div className="opacity-85 hover:opacity-100 cursor-pointer">X.com</div>
            </div>

    </footer>
}