import { cn } from "@/utils/merge"

export function Sun({ className }: { className?: string }) {


    return(
        <svg xmlns="http://www.w3.org/2000/svg" className={cn(`w-full h-full ${className}`)} fill="orange" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" stroke="#1c274c" strokeWidth="1.5"/><path stroke="#1c274c" strokeLinecap="round" strokeWidth="1.5" d="M12 2v2M12 20v2M4 12H2M22 12h-2M19.8 4.2l-2.2 2M4.2 4.2l2.2 2M6.4 17.6l-2.2 2.2M19.8 19.8l-2.2-2.2"/></svg>
    )
}