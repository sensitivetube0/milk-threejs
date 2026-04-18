import { cn } from "@/utils/merge"

type ButtonProps = {
    className?:string
    ariaLabel?:string
    children?:React.ReactNode
    onClick?:() => void
}


export function Button({
    className,
    ariaLabel,
    onClick,
    children
}:ButtonProps){

    return (
         <button 
         className={cn("p-6 bg-secondary-color text-primary cursor-pointer rounded-2xl border-2 border-amber-600", "hover:bg-secondary-800 bg-secondary-300 dark:hover:bg-secondary-700 dark:bg-secondary-900", `${className}`)}
         aria-label={ariaLabel} 
         onClick={onClick}>
            {children}
            </button>
    )


}