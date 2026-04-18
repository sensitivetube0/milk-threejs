import { Header } from "@/components/header";
import {ThemeToggle} from "@/components/ThemeToggle";
import { Footer } from "@/components/footer";

export function MainLayout({children}:{children?: React.ReactNode}){

    return (
        <div className="w-full h-full font-farmilo tracking-wide text-primary bg-primary animate-color overflow-hidden">
        <Header />
        <ThemeToggle />
        {children}
        <Footer />
        </div>
    )



}