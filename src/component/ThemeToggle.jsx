import React, { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { cn } from './lib/utils'

export const ThemeToggle = () => {
    const [isDarkMode, setIsdarkMode] = useState(false)

    useEffect(() => {
        if (localStorage.getItem("theme") === "dark") {
            document.documentElement.classList.add("dark")
            setIsdarkMode(true)
        } else {
            document.documentElement.classList.remove("dark")
            setIsdarkMode(false)
        }
    }, [])

    const toggleTheme = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove("dark")
            localStorage.setItem("theme", "light")
            setIsdarkMode(false)
        } else {
            document.documentElement.classList.add("dark")
            localStorage.setItem("theme", "dark")
            setIsdarkMode(true)

        }
    }
    return (
        <button className={cn(
            "fixed max-width top-4 right-5 z-50 p-2 rounded-full transition-colors duration-300",
            "focus:outline-hidden"
        )}
            onClick={toggleTheme}>{isDarkMode ? <Sun className='
            h-6 w-6 text-yellow-300' /> : <Moon className='h-6 w-6 text-blue-900' />}</button>
    )
}

