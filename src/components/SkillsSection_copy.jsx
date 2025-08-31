import { useState, useEffect } from "react";
import { cn } from "../lib/utils";

const skills = [
    // Frontend Skills
    { name: 'HTML', level: 100, domain: 'Avanzado', category: 'frontend', icon: '/icons/html5.svg' },
    { name: 'CSS', level: 85, domain: 'Avanzado', category: 'frontend', icon: '/icons/css.svg' },
    { name: 'JavaScript', level: 50, domain: 'Intermedio', category: 'frontend', icon: '/icons/javascript.svg' },
    { name: 'React', level: 90, domain: 'Avanzado', category: 'frontend', icon: '/icons/react_light.svg' },
    { name: 'Tailwind CSS', level: 85, domain: 'Avanzado', category: 'frontend', icon: '/icons/tailwindcss.svg' },

    // Backend Skills
    { name: 'Spring Boot', level: 95, domain: 'Avanzado', category: 'backend', icon: '/icons/spring.svg' },
    { name: 'Django', level: 90, domain: 'Avanzado', category: 'backend', icon: '/icons/django.svg' },
    { name: 'PostgreSQL', level: 80, domain: 'Avanzado', category: 'backend', icon: '/icons/postgresql.svg' },
    { name: 'MySQL', level: 75, domain: 'Intermedio', category: 'backend', icon: '/icons/mysql.svg' },
    { name: 'MongoDB', level: 50, domain: 'Intermedio', category: 'backend', icon: '/icons/mongodb.svg' },

    // Tools
    { name: 'GitHub', level: 80, domain: 'Avanzado', category: 'tools', icon: '/icons/git_dark.svg' },
    { name: 'Docker', level: 50, domain: 'Intermedio', category: 'tools', icon: '/icons/docker.svg' },
    { name: 'Postman', level: 75, domain: 'Avanzado', category: 'tools', icon: '/icons/postman.svg' },
    { name: 'Figma', level: 50, domain: 'Intermedio', category: 'tools', icon: '/icons/figma.svg' },
    { name: 'AWS', level: 45, domain: 'Básico', category: 'tools', icon: '/icons/aws_light.svg' },
    { name: 'Atlassian', level: 50, domain: 'Intermedio', category: 'tools', icon: '/icons/atlassian.svg' },
];

const categories = [
    { id: 'all', name: 'Todas' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' },
    { id: 'tools', name: 'Herramientas' },
];

export const SkillsSectionCopy = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [filteredSkills, setFilteredSkills] = useState(skills);
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        // Activar animación al cambiar categoría
        setAnimate(false);
        
        const timer = setTimeout(() => {
            const filtered = activeCategory === 'all' 
                ? skills 
                : skills.filter(skill => skill.category === activeCategory);
            
            setFilteredSkills(filtered);
            setAnimate(true);
        }, 50);

        return () => clearTimeout(timer);
    }, [activeCategory]);

    const handleCategoryChange = (categoryId) => {
        setActiveCategory(categoryId);
    };

    return (
        <section
            id="skills" 
            className="py-24 px-4 relative bg-secondary/30"
        >
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Mis <span className="text-primary">Habilidades</span>
                </h2>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category, key) => (
                        <button 
                            key={key}
                            onClick={() => handleCategoryChange(category.id)}
                            className={cn(
                                "px-5 py-2 rounded-full transition-all duration-300 capitalize cursor-pointer",
                                activeCategory === category.id 
                                ? "bg-primary text-primary-foreground scale-105" 
                                : "bg-secondary/70 text-foreground hover:bg-primary/30 hover:text-primary-foreground"                                
                            )}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSkills.map((skill, index) => (
                        <div 
                            key={skill.name} 
                            className={cn(
                                "gradient-border p-6 rounded-lg shadow-xs card-hover",
                                "opacity-0 transform translate-y-4",
                                animate && "animate-fade-in",
                                "transition-all duration-500"
                            )}
                            style={{ 
                                animationDelay: `${index * 0.1}s`,
                                animationFillMode: 'forwards'
                            }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <img 
                                    src={skill.icon} 
                                    alt={skill.name}
                                    className="w-8 h-8 object-contain"
                                />
                                <h3 className="font-semibold text-lg">{skill.name}</h3>
                            </div>

                            <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden mb-2">
                                <div 
                                    className={cn(
                                        "bg-primary h-2 rounded-full relative",
                                        animate && "growing-bar"
                                    )}
                                    style={{
                                        width: `${skill.level}%`,
                                        transform: animate ? 'scaleX(1)' : 'scaleX(0)',
                                        transition: animate ? 'transform 1.5s ease-out' : 'none'
                                    }}
                                />
                            </div>

                            <div className="flex justify-end items-center mt-2">
                                <span className="text-sm text-muted-forground">
                                    Dominio: <span className="text-primary font-bold text-glow">{skill.domain}</span>
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};