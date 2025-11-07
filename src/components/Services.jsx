import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Syringe, HeartPulse } from 'lucide-react';

const services = [
    {
        icon: <Stethoscope className="h-10 w-10 text-pink-500" />,
        title: 'Consultas Generales',
        description: 'Chequeos de rutina y diagnóstico para mantener a tu mascota sana y feliz.',
    },
    {
        icon: <Syringe className="h-10 w-10 text-pink-500" />,
        title: 'Vacunación y Prevención',
        description: 'Planes de vacunación personalizados para proteger a tu compañero de vida.',
    },
    {
        icon: <HeartPulse className="h-10 w-10 text-pink-500" />,
        title: 'Cirugías y Especialidades',
        description: 'Procedimientos quirúrgicos avanzados con tecnología de punta y cuidado postoperatorio.',
    },
];

const cardVariants = {
    offscreen: {
        y: 50,
        opacity: 0,
    },
    onscreen: {
        y: 0,
        opacity: 1,
        transition: {
            type: 'spring',
            bounce: 0.4,
            duration: 0.8,
        },
    },
};

const Services = () => {
    return (
        <section id="servicios" className="py-20 bg-pink-50/50">
            <div className="container mx-auto px-6 md:px-12 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
                >
                    Servicios que Ofrecemos
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg text-gray-600 mb-16 max-w-2xl mx-auto"
                >
                    Todo lo que tu mascota necesita para una vida plena y saludable, en un solo lugar.
                </motion.p>
                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial="offscreen"
                            whileInView="onscreen"
                            viewport={{ once: true, amount: 0.5 }}
                            variants={cardVariants}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="bg-pink-100 rounded-full p-4 inline-block mb-6">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                            <p className="text-gray-600">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;