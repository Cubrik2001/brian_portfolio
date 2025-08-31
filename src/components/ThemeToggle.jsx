/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
import { MoonStar, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "../lib/utils";

export const ThemeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const storedTheme = localStorage.getItem("theme");
        if (storedTheme === "dark") {
        setIsDarkMode(true);
        document.documentElement.classList.add("dark");
        } else {
        localStorage.setItem("theme", "light");
        setIsDarkMode(false);
        }
    }, []);

    const toggleTheme = () => {
        if (isDarkMode) {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
        setIsDarkMode(false);
        } else {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
        setIsDarkMode(true);
        }
    };

    return (
        <button 
            onClick={toggleTheme}
            className={cn(
                "rounded-full transition-colors duration-300",
                "focus:outlin-hidden",
                "hover:bg-primary/10"
            )}
            aria-label={isDarkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
        >
            {isDarkMode ? (
                <Sun className="h-6 text-yellow-500" fill="#f0b100"/> 
            ) : (
                <MoonStar className="h-6 text-cyan-700" fill="#007595"/>
            )}
        </button>
    );
};