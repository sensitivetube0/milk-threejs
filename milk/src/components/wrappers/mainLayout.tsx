import { Header } from "@/components/header";
import {ThemeToggle} from "@/components/ThemeToggle";


export function MainLayout({children}:{children?: React.ReactNode}){

    return (
        <div className="w-full min-h-screen font-farmilo tracking-wide text-primary bg-primary animate-color">
        <Header />
        <ThemeToggle />
        {children}
        </div>
    )



}