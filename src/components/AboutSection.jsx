import { Briefcase, Code, User } from "lucide-react";
import { cn } from "../lib/utils";


export const AboutSection = () => {
    return (
        <section
            id="about"
            className="py-24 px-4 sm:px-1 relative" 
        >
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    Acerca <span className="text-primary">de Mi</span>
                </h2>

                <div className={cn(
                    "grid grid-cols-1 md:grid-cols-2 gap-12 items-center",
                    "bg-about-card/30 backdrop-blur-sm",
                    "p-8 rounded-2xl border border-border",
                )}>
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">
                            <strong className="text-primary">Ing. Software </strong>Especilizado en Backend
                        </h3>

                        <p className="text-muted-foreground text-left">
                            Con 3 años de experiencia práctica en desarrollo frontend y backend, 
                            me especializo en la creación de aplicaciones web responsivas, escalables 
                            y centradas en el usuario.
                        </p>

                        <p className="text-muted-foreground text-left">
                            He creado páginas de destino, aplicaciones web y diseños UI/UX fluidos, 
                            garantizando un rendimiento y una estética excelentes. Me centro 
                            en un código limpio y fácil de mantener que impulse los resultados.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button">
                                Contáctame
                            </a>
                            <a 
                                href="/Brian_Reyes_CV.pdf" 
                                download="Brian_Reyes_CV.pdf"
                                targget="_blank"
                                className={cn(
                                    "px-6 py-2 rounded-full border border-primary text-primary",
                                    "hover:bg-primary/30 transition-colors duration-300"
                                )}>
                                Descargar CV
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="gradient-border p-6 card-hover rounded-2xl">
                            <div className="flex flex-col sm:flex-row items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Code className="h-6 w-6 text-primary"/>
                                </div>
                                <div className="text-left">
                                    <h4 className="text-lg font-semibold">Desarrollo Web</h4>
                                    <p className="text-muted-foreground">
                                        Desarrollo de aplicaciones web modernas y escalables con tecnologías 
                                        como React, Angular y Django.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover rounded-2xl">
                            <div className="flex flex-col sm:flex-row items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <User className="h-6 w-6 text-primary"/>
                                </div>
                                <div className="text-left">
                                    <h4 className="text-lg font-semibold">Diseño Centrado en el Usuario</h4>
                                    <p className="text-muted-foreground">
                                        Creación de interfaces intuitivas y atractivas que mejoran la 
                                        experiencia del usuario.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover rounded-2xl">
                            <div className="flex flex-col sm:flex-row items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Briefcase className="h-6 w-6 text-primary"/>
                                </div>
                                 <div className="text-left">
                                    <h4 className="text-lg font-semibold">Soluciones Empresariales</h4>
                                    <p className="text-muted-foreground">
                                        Desarrollo de aplicaciones empresariales robustas y escalables 
                                        para problemas complejos.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};