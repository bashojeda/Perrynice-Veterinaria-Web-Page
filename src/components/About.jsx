import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="nosotros" className="py-20">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="relative w-full max-w-md mx-auto">
                            <div className="absolute -top-4 -left-4 w-full h-full bg-rose-200 rounded-3xl transform -rotate-6"></div>
                            <img
                                className="relative w-full h-auto object-cover rounded-3xl shadow-2xl"
                                alt="Equipo de veterinarios sonriendo juntos en la clínica"
                             src="https://images.unsplash.com/photo-1528846458260-306bde7ff99c" />
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-left"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                            Sobre <span className="text-pink-500">Perrynice</span>
                        </h2>
                        <p className="text-gray-600 mb-4">
                            Somos un equipo de profesionales apasionados por la salud y el bienestar animal. Desde nuestra fundación, nos hemos dedicado a ofrecer una atención médica de la más alta calidad, combinando la ciencia con un profundo amor por los animales.
                        </p>
                        <p className="text-gray-600">
                            Nuestra clínica está equipada con la última tecnología para garantizar diagnósticos precisos y tratamientos efectivos. Pero más allá de la tecnología, creemos que la confianza y el cariño son clave en la recuperación de cada paciente.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;