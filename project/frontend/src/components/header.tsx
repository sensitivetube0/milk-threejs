import { Logo } from "@/components/svgs/logo";
import { useIsMobile } from "@/hooks/useIsMobile";
import { Link } from "@tanstack/react-router";
import { BurgerMenu } from "./svgs/burgerMenu";
import { Activity, useState } from "react";
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP,ScrollTrigger);

export function Header(){

    const isMobile = useIsMobile();
    const [navOpen, setNavOpen] = useState(false);
    const openNav = () => {

        if(!navOpen){
            // open nav
        
            setNavOpen(true);

        } else {
            // close nav
            setNavOpen(false);
        }

    }
    useGSAP(() => {
        if(!navOpen)return;

        const tl  = gsap.timeline();
        tl.fromTo('.mobile-nav', {x:0, opacity: 0}, {x: -0.5, opacity: 1, duration: 0.3, ease: 'power2.out'})


    }, [navOpen])

    return (
        <header className="w-full py-6 max-sm:px-6 text-center text-xl font-bold flex items-center bg-primary-400/90 animate-color  z-125 header-scroll dark:bg-primary-900/90 sticky top-0">
            <Link to='/' className="w-20 h-20 mr-auto">
            <Logo />
            </Link>
            {!isMobile ? <nav className="gap-6 hidden md:flex px-6">
                    <Link to='/' hash="#locations">Locations</Link>
                    <Link className="" to="/recipes">Recipes</Link>
                    <Link className="" to="/about">About us</Link>
                </nav> : <BurgerMenu onClick={() => openNav()}classes="mr-6"/>}
            
            <Activity mode={navOpen && isMobile? 'visible' : 'hidden'}>
             <nav className="top-32 right-0 h-screen flex flex-col items-center gap-16 pt-12 px-6 mobile-nav dark:bg-neutral-700 z-100 bg-primary-700 fixed">
                    <a className="" href="#locations" onClick={() => setNavOpen(false)}>Locations</a>
                    <Link className="" to="/recipes" onClick={() => setNavOpen(false)}>Recipes</Link>
                    <Link className="" to="/about" onClick={() => setNavOpen(false)}>About us</Link>
                </nav>
            </Activity>
        </header>
    )
}