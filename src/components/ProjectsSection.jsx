/* eslint-disable no-unused-vars */

import { ArrowRight, Database, ExternalLinkIcon, GithubIcon } from "lucide-react";
import { useEffect, useState } from "react";


const projects = [
    {
        id: 1,
        tittle: "Netcom",
        description: "Un E-commerce de juegos, desarrollado con ReactJS, Spring Boot y MySQL. Incluye login, carrito de compras y gestión de pedidos",
        image: "/projects/netcom_logo.png",
        tags: [
            { name: "ReactJS", icon_light: "/icons/react_light.svg", icon_dark: "/icons/react_dark.svg" }, 
            { name: "Spring Boot", icon_light: "/icons/spring.svg", icon_dark: "/icons/spring.svg" }, 
            { name: "MySQL", icon_light: "/icons/mysql.svg", icon_dark: "/icons/mysql.svg" },
            { name: "Tailwind CSS", icon_light: "/icons/tailwindcss.svg", icon_dark: "/icons/tailwindcss.svg" },
            { name: "GitHub", icon_light: "/icons/git_light.svg", icon_dark: "/icons/git_dark.svg" },
            { name: "Postman", icon_light: "/icons/postman.svg", icon_dark: "/icons/postman.svg" }
        ],
        demoUrl: "https://github.com/Cubrik2001/netcom_backend",
        githubUrl: "https://github.com/Cubrik2001/netcom",
    },
    {
        id: 2,
        tittle: "PolizAqui",
        description: "Una landing page de Polizas de Seguro, integrando envio de correos, soporte en Cpanel y control de spam con ReCaptcha",
        image: "/projects/polizaqui.png",
        tags: [
            { name: "HTML", icon_light: "/icons/html5.svg", icon_dark: "/icons/html5.svg" }, 
            { name: "CSS", icon_light: "/icons/css.svg", icon_dark: "/icons/css.svg" }, 
            { name: "Javascrip", icon_light: "/icons/javascript.svg", icon_dark: "/icons/javascript.svg" },
            { name: "PHP", icon_light: "/icons/php_light.svg", icon_dark: "/icons/php_dark.svg" },
            { name: "Cpanel", icon_light: "/icons/cpanel.svg", icon_dark: "/icons/cpanel.svg" },
            { name: "ReCaptcha", icon_light: "/icons/google.svg", icon_dark: "/icons/google.svg" }

        ],
        demoUrl: "https://polizaqui.com/",
        githubUrl: "https://themeforest.net/item/sonchoy-insurance-company-php-template/57152323?srsltid=AfmBOoo4Rs7C-93NgmqKIQ2B8unjL7xTGbRGdBijVzpNt2Tn0af_zXQO",
    },
    {
        id: 3,
        tittle: "En desarrollo",
        description: "En continuo desarrollo para más Proyectos",
        image: "/projects/comming_soon.png",
        tags: [
            { name: "Pycharm", icon_light: "/icons/pycharm.svg", icon_dark: "/icons/pycharm.svg" }, 
            { name: "Intellij", icon_light: "/icons/intellijidea.svg", icon_dark: "/icons/intellijidea.svg" }, 
            { name: "Linux", icon_light: "/icons/linux.svg", icon_dark: "/icons/linux.svg" },
            { name: "Android", icon_light: "/icons/android-icon.svg", icon_dark: "/icons/android-icon.svg" },
            { name: "Vite", icon_light: "/icons/vitejs.svg", icon_dark: "/icons/vitejs.svg" },
            { name: "Vs Code", icon_light: "/icons/vscode.svg", icon_dark: "/icons/vscode.svg" },
            { name: "Wordpress", icon_light: "/icons/wordpress.svg", icon_dark: "/icons/wordpress.svg" }
        ],
        demoUrl: "#",
        githubUrl: "https://github.com/Cubrik2001",
    }
];

export const ProjectsSection = () => {
    const [isDarkMode, setIsDarkMode] = useState();

    useEffect(() => {
    
        const checkDarkMode = () => {
            setIsDarkMode(document.documentElement.classList.contains('dark'));
        };
    
        checkDarkMode();
    
        const observer = new MutationObserver(checkDarkMode);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class']
        });
    
        return () => {
            observer.disconnect();
        }
    
    }, []);

    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Mis <span className="text-primary font-bold">Proyectos</span>
                </h2>

                <p className="text-lg text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Aqui encontrarás varios de los proyectos que he desarrollado, 
                    desarrollados con un enfoque en la eficiencia y calidad,
                    una gran atención a la experiencia de usuario
                    y manejo de multiples tecnologias.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, key) => (
                        <div key={key} className="group gradient-border rounded-lg overflow-hidden shadow-xs card-hover">
                            
                            <div className="h-48 overflow-hidden">
                                <img 
                                    src={project.image} 
                                    alt={project.tittle} 
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            <div className="p-2 mt-2">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <span
                                            className="px-2 py-1 text-xs font-medium rounded-full text-secondary-foreground"
                                        >
                                            {isDarkMode ? (
                                                <img src={tag.icon_dark} alt={tag.name} className="h-8 w-8 transition-transform duration-500 group-hover:scale-110" />
                                            ) : (
                                                <img src={tag.icon_light} alt={tag.name} className="h-8 w-8 transition-transform duration-500 group-hover:scale-110" />
                                            )}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <h3 className="text-xl font-semibold mb-2 ml-2 text-left">{project.tittle}</h3>
                            <p className="text-muted-foreground mb-4 mx-2 text-sm text-left">
                                {project.description}
                            </p>
                            <div className="flex justify-left items-center mx-2">
                                <div className="flex space-x-3  mb-4">
                                    <a href={project.demoUrl}
                                        target="_blank"
                                        className="text-foreground/70 hover:text-primary transition-colors duration-300"
                                    >
                                        {project.id == 1 ? <Database/> : <ExternalLinkIcon/>}
                                    </a>
                                    <a 
                                        href={project.githubUrl}
                                        target="_blank"
                                        className="text-foreground/70 hover:text-primary transition-colors duration-300"
                                    >
                                        <GithubIcon/>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a 
                        href="https://github.com/Cubrik2001"
                        className="cosmic-button w-fit flex items-center mx-auto gap-2"
                        target="_blank"
                    >
                        Visita mi Github <ArrowRight size={16}/>
                    </a>
                </div>
            </div>
        </section>
    );
};