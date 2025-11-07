import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
    const { toast } = useToast();

    const handleAppointmentClick = () => {
        toast({
            title: "¡Agenda tu cita!",
            description: "🚧 ¡Esta función aún no está implementada, pero no te preocupes! Puedes solicitarla en tu próximo mensaje. 🚀",
        });
    };

    return (
        <section id="contacto" className="py-20 bg-pink-50/50">
            <div className="container mx-auto px-6 md:px-12 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
                >
                    Ponte en Contacto
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto"
                >
                    ¿Tienes alguna pregunta o quieres agendar una cita? Estamos aquí para ayudarte.
                </motion.p>
                <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-left">
                    <div className="flex items-start gap-4">
                        <MapPin className="h-8 w-8 text-pink-500 mt-1" />
                        <div>
                            <h3 className="font-bold text-lg text-gray-800">Dirección</h3>
                            <p className="text-gray-600">Av. Siempre Viva 123, Springfield</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Phone className="h-8 w-8 text-pink-500 mt-1" />
                        <div>
                            <h3 className="font-bold text-lg text-gray-800">Teléfono</h3>
                            <p className="text-gray-600">(123) 456-7890</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Mail className="h-8 w-8 text-pink-500 mt-1" />
                        <div>
                            <h3 className="font-bold text-lg text-gray-800">Email</h3>
                            <p className="text-gray-600">contacto@perrynice.com</p>
                        </div>
                    </div>
                </div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-16"
                >
                    <Button
                        onClick={handleAppointmentClick}
                        className="bg-pink-500 text-white hover:bg-pink-600 rounded-full px-10 py-7 text-xl font-bold shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                    >
                        Agendar una Cita Online
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;