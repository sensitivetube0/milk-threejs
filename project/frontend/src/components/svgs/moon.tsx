
import { cn } from "@/utils/merge"

export function Moon({className}:{className?:string}){

    return(
    <svg xmlns="http://www.w3.org/2000/svg" className={cn(`w-full h-full ${className}`)} fill="none" viewBox="0 0 24 24"><path fill="#F2F2F4" d="M12 22a10 10 0 0 0 10-10c0-.5-.7-.5-1-.1a6.5 6.5 0 1 1-8.9-9c.4-.2.4-.9-.1-.9a10 10 0 1 0 0 20"/></svg>
    )
}