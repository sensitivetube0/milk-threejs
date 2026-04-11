import { Logo } from "@/components/svgs/logo";
import { useIsMobile } from "@/hooks/useIsMobile";
import { Link } from "@tanstack/react-router";
import { BurgerMenu } from "./svgs/burgerMenu";
import { use, useState } from "react";
import gsap from "gsap";
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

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
        tl.fromTo('.mobile-nav', {x: 100, opacity: 0}, {x: 0, opacity: 1, duration: 0.3, ease: 'power2.out'})


    }, [navOpen])

    return (
        <header className="w-full py-6 max-sm:px-6 text-center text-xl font-bold flex items-center bg-secondary animate-color">
            <div className="w-20 h-20 mr-auto">
            <Logo />
            </div>
            {!isMobile ? <nav className="gap-6 hidden md:flex px-6">
                    <Link className="" to="/about">Locations</Link>
                    <Link className="" to="/about">Recipes</Link>
                    <Link className="" to="/about">About us</Link>
                </nav> : <BurgerMenu onClick={() => openNav()}classes="mr-6"/>}
            {navOpen && isMobile && <nav className="absolute top-30 right-0 h-full bg-primary flex flex-col items-center gap-8 py-4 animate-fadeIn px-6 mobile-nav translate-x-30 animate">
                    <a className="" href="#locations" onClick={() => setNavOpen(false)}>Locations</a>
                    <Link className="" to="/about" onClick={() => setNavOpen(false)}>Recipes</Link>
                    <Link className="" to="/about" onClick={() => setNavOpen(false)}>About us</Link>
                </nav>}
        </header>
    )
}