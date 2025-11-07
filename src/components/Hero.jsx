import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    const { toast } = useToast();

    const handleCTAClick = () => {
        toast({
            title: "¡Función no implementada!",
            description: "🚧 ¡Esta función aún no está implementada, pero no te preocupes! Puedes solicitarla en tu próximo mensaje. 🚀",
        });
    };

    return (
        <section className="container mx-auto px-6 md:px-12 py-20 md:py-32 text-center">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-left"
                >
                    <h1 className="text-4xl md:text-6xl font-black text-gray-800 mb-4 leading-tight">
                        Cuidado <span className="text-pink-500">Excepcional</span> para tu Mejor Amigo
                    </h1>
                    <p className="text-lg text-gray-600 mb-8 max-w-lg">
                        En Perrynice, tratamos a tus mascotas como familia. Servicios veterinarios completos con un toque de amor y profesionalismo.
                    </p>
                    <Button
                        onClick={handleCTAClick}
                        className="bg-pink-500 text-white hover:bg-pink-600 rounded-full px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group"
                    >
                        Nuestros Servicios <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    <div className="relative w-full max-w-md mx-auto">
                        <div className="absolute -top-4 -right-4 w-full h-full bg-pink-200 rounded-3xl transform rotate-6"></div>
                        <img
                            className="relative w-full h-auto object-cover rounded-3xl shadow-2xl"
                            alt="Veterinaria sonriente sosteniendo un adorable cachorro"
                         src="https://images.unsplash.com/photo-1620931666541-4ea152ae2568" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;