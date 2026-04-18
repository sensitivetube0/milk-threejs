import { useEffect, useState } from "react";



export function useTheme(){

    const [theme,setTheme] = useState<'light' | 'dark'>(() => 
    {
        const savedTheme = window.localStorage.getItem('theme');
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    return savedTheme === 'dark' || (!savedTheme && prefersDark && savedTheme !== 'light') ? 'dark' : 'light';
    }
    )



    useEffect(() => {
        if(theme){
        console.log('it runs')
        if(theme ==='light'){
        document.documentElement.classList.remove('dark')
        }else{
        document.documentElement.classList.add('dark')
        }
        window.localStorage.setItem('theme',theme)
        }

    },[theme])
    const toggleTheme = (theme:'light' | 'dark') => setTheme(theme) 

    return {theme,toggleTheme}
}