/* eslint-disable no-unused-vars */
import { ArrowDown, Mouse } from "lucide-react";
import { Cursor, useTypewriter } from "react-simple-typewriter"



export const HeroSection = () => {
    const [text] = useTypewriter({
        words: ['Brian', 'Ingeniero'],
        loop: true,
        typeSpeed: 90,
        deleteSpeed: 70,
        delaySpeed: 1500
    });

    const [text2] = useTypewriter({
        words: ['Reyes', 'Informático'],
        loop: true,
        typeSpeed: 90,
        deleteSpeed: 70,
        delaySpeed: 1500,
        startDelay: 3000
    });

    return (
        <section 
            id="hero" 
            className="relative min-h-screen flex flex-col items-center justify-center px-4"
        >
            <div className="container max-w-4xl mx-auto text-center z-10">
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                        <span className="opacity-0 animate-fade-in">Hola, Soy </span>
                        <span className="text-primary opacity-0 animate-fade-in-delay-2">
                            {text}
                        </span>
                        <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-3">
                            {text2}
                            <Cursor cursorStyle="|" cursorColor="var(--primary)"/>
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-4">
                        Tengo <strong>más de dos años de experiencia</strong> en desarrollo web. 
                        Me especializo en crear aplicaciones web de alto rendimiento, escalables y 
                        visualmente modernas.
                    </p>

                    <div className="pt-4 opacity-0 animate-fade-in-delay-5">
                        <a href="#projects" className="cosmic-button">
                            Ver mis proyectos
                        </a>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
                <span className="text-lg md:text-xl text-foreground py-1"><Mouse/></span>
                <ArrowDown className="h-5 w-5 text-primary"/>
            </div>
        </section>
    );
};