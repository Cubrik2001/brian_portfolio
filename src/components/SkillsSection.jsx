/* eslint-disable no-unused-vars */

import { useState } from "react";
import { cn } from "../lib/utils";



const skills = [
    //Frontend Skills
    { name: 'HTML', level: 100, domain: 'Avanzado', category: 'frontend' },
    { name: 'CSS', level: 85, domain: 'Avanzado', category: 'frontend' },
    { name: 'JavaScript', level: 50, domain: 'Intermedio', category: 'frontend' },
    { name: 'React', level: 90, domain: 'Avanzado', category: 'frontend' },
    { name: 'Tailwind CSS', level: 85, domain: 'Avanzado', category: 'frontend' },

    //Backend Skills
    { name: 'Spring Boot', level: 95, domain: 'Avanzado', category: 'backend' },
    { name: 'Django', level: 90, domain: 'Avanzado', category: 'backend' },
    { name: 'PostgreSQL', level: 80, domain: 'Avanzado', category: 'backend' },
    { name: 'MySQL', level: 75, domain: 'Intermedio', category: 'backend' },
    { name: 'MongoDB', level: 50, domain: 'Intermedio', category: 'backend' },

    //Tools
    { name: 'GitHub', level: 80, domain: 'Avanzado', category: 'tools' },
    { name: 'Docker', level: 50, domain: 'Intermedio', category: 'tools' },
    { name: 'Postman', level: 75, domain: 'Avanzado', category: 'tools' },
    { name: 'Figma', level: 50, domain: 'Intermedio', category: 'tools' },
    { name: 'AWS', level: 45, domain: 'Básico', category: 'tools' },
    { name: 'Atlassian', level: 50, domain: 'Intermedio', category: 'tools' },
];

const categories = [
    { id: 'all', name: 'Todas' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' },
    { id: 'tools', name: 'Herramientas' },
];

export const SkillsSection = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredSkills = skills.filter((skill) => 
        activeCategory === 'all' || skill.category === activeCategory);
    
    return (
        <section
            id="skills" 
            className="py-24 px-4 relative bg-secundary/30"
        >
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Mis <span className="text-primary">Habilidades</span>
                </h2>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category, key) => (
                        <button 
                            key={key}
                            onClick={() => setActiveCategory(category.id)}
                            className={cn(
                                "px-5 py-2 rounded-full transition-colors duration-300 capitalize cursor-pointer",
                                 activeCategory === category.id 
                                 ? "bg-primary text-primary-foreground" 
                                 : "bg-secondary/70 text-foreground hover:bg-primary/30 hover:text-primary-foreground transition-colors duration-300"                                
                            )}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSkills.map((skill, key) => (
                        <div key={key} className="gradient-border p-6 rounded-lg shadow-xs card-hover">
                            <div className="text-left mb-4">
                                <h3 className="font-semibold text-lg">{skill.name}</h3>
                            </div>

                            <div className="w-full bg-secundary/50 h-2 rounded-full overflow-hidden">
                                <div 
                                    className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                                    style={{width: skill.level + '%'}}
                                />
                            </div>

                            <div className="text-right mt-1">
                                <span className="text-sm text-muted-forground">Dominio: <span className="text-primary font-bold text-glow">{skill.domain}</span></span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};