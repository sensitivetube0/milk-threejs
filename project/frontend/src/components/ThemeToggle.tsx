import { useEffect, useState } from "react";
import {useTheme } from '@/hooks/useTheme'
import { Sun } from "@/components/svgs/sun";
import { Moon } from "@/components/svgs/moon";

type Theme = 'light' | 'dark';

export function ThemeToggle(){

  const {theme,toggleTheme} = useTheme()

  return (
    <div className="relative">
    <div className="pt-2 absolute top-2 right-4 z-70">
      {theme === 'light' ? (
        <button  
        className="cursor-pointer w-20"
        aria-label="Light theme toggle"
        onClick={() => toggleTheme('dark')}>
          <Sun className="cursor-pointer"/>
        </button>

      )
      :
      (
        <button 
        className="cursor-pointer w-20"
        aria-label="Dark theme toggle"
        onClick={() => toggleTheme('light')}>
          <Moon className="cursor-pointer"/>
          </button>
      )
    }
    </div>
 </div>
  )



}
