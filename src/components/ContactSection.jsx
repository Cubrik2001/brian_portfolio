/* eslint-disable no-unused-vars */
import { Gamepad2, Instagram, LinkedinIcon, MailIcon, MapPinCheck, SendIcon, Smartphone } from "lucide-react";
import { cn } from "../lib/utils";
import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
import HCaptcha from '@hcaptcha/react-hcaptcha';


export const ContactSection = () => {
    // const { register, handleSubmit, setValue } = useForm();

    // const onHCaptchaChange = (token) => {
    //     setValue("h-captcha-response", token);
    // };

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        formData.append("access_key", "6bd9c050-0ccb-43ff-94a8-55754b0c6519");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: json
        }).then((res) => res.json());

        if (res.success) {
            Swal.fire({
                title: "Genial, Lo lograste!",
                text: "tu mensaje se envío son exito!",
                icon: "success"
            });
        } else {
            Swal.fire({
                title: "Ops, algo salió mal",
                text: "Lo sentimos, nuestro servidor ha marcado este mensaje como spam. Ponte en contacto con el servicio de asistencia si el problema persiste.",
                icon: "error"
            });
        }
    };

    return (
        <section
            id="contact"
            className="py-24 px-4 relative bg-secondary/20 backdrop-blur-sm" 
        >
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
                    Ponte en <span className="text-primary">Contacto</span>
                </h2>

                <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-8 text-xl">
                    ¿Tienes un proyecto en mente o simplemente quieres saludar? 
                    ¡Me encantaría saber de ti! Ya sea que tengas una idea específica, 
                    una colaboración en mente o solo quieras charlar sobre tecnología, 
                    no dudes en contactarme.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <h3 className="text-2xl font-semibold mb-6">
                            Infomación de Contacto
                        </h3>

                        <div className="space-y-6 justify-center">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <MailIcon className="h-6 w-6 text-primary"/>
                                </div>
                                <div>
                                    <h4 className="font-medium text-left"> Correo</h4>
                                    <a 
                                        href="mailto:brian.artorias@gmail.com"
                                        className="text-muted-foreground hover:text-primary transition-colors duration-300"
                                    >
                                        brian.artorias@gmail.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6 justify-center">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Smartphone className="h-6 w-6 text-primary"/>
                                </div>
                                <div>
                                    <h4 className="font-medium text-left"> Número</h4>
                                    <a 
                                        href="tel:+584142112590"
                                        className="text-muted-foreground hover:text-primary transition-colors duration-300"
                                    >
                                        +58 414-211-2590
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6 justify-center">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <MapPinCheck className="h-6 w-6 text-primary"/>
                                </div>
                                <div>
                                    <h4 className="font-medium text-left"> Dirección</h4>
                                    <a
                                        className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer"
                                    >
                                        Caracas, Distrito Capital, Venezuela.
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8">
                            <h4 className="font-medium mb-4">Sigue mis redes</h4>
                            <div className="flex space-x-4 justify-center">
                                <a href="https://www.linkedin.com/in/brian-reyes-914460312/" target="_blank">
                                    <LinkedinIcon className="h-8 w-8 text-cyan-500"/>
                                </a>

                                <a href="https://www.instagram.com/brian_j.r/" target="_blank">
                                    <Instagram className="h-8 w-8 text-red-400"/>
                                </a>

                                <a href="https://discord.gg/qajaJcEE" target="_blank">
                                    <Gamepad2 className="h-8 w-8 text-fuchsia-400"/>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card/50 p-6 rounded-lg shadow-xs backdrop-blur-sm">
                        <h3 className="text-2xl font-semibold mb-6">Contáctame</h3>
                        
                        <form 
                            onSubmit={onSubmit}
                            className="space-y-6"
                        >
                            <div>
                                <div className="text-left mb-2">
                                    <label htmlFor="name" className="block text-sm font-medium">Nombre</label>
                                </div>
                                <input 
                                    type="text" 
                                    id="name" 
                                    name="name" 
                                    required
                                    className={cn(
                                        "w-full px-4 py-3 rounded-md border border-input bg-about-card/40",
                                        "focus:outline-hidden focus:ring-2 focus:ring-primary"
                                    )}
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <div className="text-left mb-2">
                                    <label htmlFor="email" className="block text-sm font-medium">Correo</label>
                                </div>
                                <input 
                                    type="email" 
                                    id="email" 
                                    name="email" 
                                    required
                                    className={cn(
                                        "w-full px-4 py-3 rounded-md border border-input bg-about-card/40",
                                        "focus:outline-hidden focus:ring-2 focus:ring-primary"
                                    )}
                                    placeholder="jonhdoe@gmail.com"
                                />
                            </div>

                            <div>
                                <div className="text-left mb-2">
                                    <label htmlFor="message" className="block text-sm font-medium">Mensaje</label>
                                </div>
                                <textarea  
                                    id="message" 
                                    name="message" 
                                    required
                                    className={cn(
                                        "w-full px-4 py-3 rounded-md border border-input bg-about-card/40",
                                        "focus:outline-hidden focus:ring-2 focus:ring-primary",
                                        "resize-none"
                                    )}
                                    placeholder="Saludos..."
                                />
                            </div>

                            {/* <HCaptcha
                                sitekey="c69c8a18-ed1e-4790-bf80-34d4344a5c12"
                                reCaptchaCompat={false}
                                onVerify={onHCaptchaChange} 
                            />  */}
                            
                            <div className="flex items-center justify-center">
                                <button 
                                    type="submit"
                                    className={cn(
                                        "cosmic-button w-2/3 flex items-center justify-center gap-2",
                                        ""
                                    )}
                                >
                                    Enviar Mensaje <SendIcon size={22}/>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
            
        </section>
    );
};