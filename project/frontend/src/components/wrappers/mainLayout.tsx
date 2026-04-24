import { Header } from "@/components/header";
import {ThemeToggle} from "@/components/ThemeToggle";
import { Footer } from "@/components/footer";

export function MainLayout({children}:{children?: React.ReactNode}){

    return (
        <div className="w-full min-h-full font-farmilo tracking-wide text-primary bg-primary animate-color main-div-scroll">
        <Header />
        {/* <div className="py-4 w-full animate-color"></div> */}
        <ThemeToggle />
        {children}
        <Footer />
        </div>
    )



}