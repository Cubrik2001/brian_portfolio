import { useEffect, useState } from "react";
import { cn } from "../lib/utils";
import { X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
    {name: "Inicio", href: "#hero"},
    {name: "Acerca", href: "#about"},
    {name: "Habilidades", href: "#skills"},
    {name: "Proyectos", href: "#projects"},
    {name: "Contacto", href: "#contact"},
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        const checkDarkMode = () => {
            setIsDarkMode(document.documentElement.classList.contains('dark'));
        };

        checkDarkMode();

        const observer = new MutationObserver(checkDarkMode);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class']
        });

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <div className="drawer drawer-end">
            <input id="navbar-drawer" type="checkbox" className="drawer-toggle" />
            
            <div className="drawer-content">
                <nav className={cn(
                    "fixed w-full z-40 transition-all duration-300",
                    isScrolled ? "py-3 bg-navbar/30 backdrop-blur-sm shadow-xs" : "py-5",
                )}>
                    <div className="container flex items-center justify-between">
                        <a href="#hero" className="mr-20 flex space-x-1 items-center justify-between text-xl font-mono text-primary">
                            {isDarkMode ? (
                                <img src="/logo_ribandev.png" alt="Logo" className="h-12 w-auto" />
                            ) : (
                                <img src="/light_logo_ribandev.png" alt="Logo" className="h-12 w-auto" />
                            )}
                            <span className="relative z-10">
                                <span className="text-glow text-foreground"> Brian</span>Dev
                            </span>
                        </a>

                        <div className="flex justify-center items-center gap-1">
                            {/* Desktop version */}
                            <div className="hidden md:flex space-x-8 mr-8">
                                {navItems.map((item, index) => (
                                    <a 
                                        key={index}  
                                        href={item.href} 
                                        className="text-xl font-semibold text-foreground/80 hover:text-primary transition-colors duration-300"
                                    >
                                        {item.name}
                                    </a>                        
                                ))}
                            </div>

                            {/* Desktop Theme Toggle */}
                            <div className="hidden md:block">
                                <ThemeToggle />
                            </div>
                        </div>

                        {/* Mobile buttons container */}
                        <div className="flex items-center gap-2 md:hidden">
                            {/* Mobile Theme Toggle */}
                            <div className="md:hidden">
                                <ThemeToggle />
                            </div>
                            
                            {/* Mobile menu button */}
                            <label 
                                htmlFor="navbar-drawer" 
                                className="btn btn-ghost btn-circle drawer-button"
                                aria-label="Abrir menú"
                            >
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    className="h-6 w-6" 
                                    fill="none" 
                                    viewBox="0 0 24 24" 
                                    stroke="currentColor"
                                >
                                    <path 
                                        strokeLinecap="round" 
                                        strokeLinejoin="round" 
                                        strokeWidth={2} 
                                        d="M4 6h16M4 12h16M4 18h16" 
                                    />
                                </svg>
                            </label>
                        </div>
                    </div>
                </nav>
            </div>

            {/* Drawer Side (Mobile Menu) */}
           <div className="drawer-side z-50">
                <label htmlFor="navbar-drawer" aria-label="Cerrar menú" className="drawer-overlay"></label>
                
                <div className={cn(
                    "menu p-6 w-80 min-h-full relative",
                    "bg-background/95 backdrop-blur-md",
                    "flex flex-col"
                )}>
                    {/* Close button (X) in top right corner */}
                    <label 
                        htmlFor="navbar-drawer" 
                        className="btn btn-ghost btn-circle absolute top-4 right-4"
                        aria-label="Cerrar menú"
                    >
                        <X className="h-6 w-6" />
                    </label>

                    <div className="flex flex-col space-y-0 text-left mt-16">
                        {navItems.map((item, index) => (
                            <a 
                                key={index}  
                                href={item.href} 
                                className="text-lg font-semibold text-foreground/80 hover:text-primary transition-colors duration-300 py-4 border-b border-foreground/20"
                                onClick={() => document.getElementById('navbar-drawer').checked = false}
                            >
                                {item.name}
                            </a>                        
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};