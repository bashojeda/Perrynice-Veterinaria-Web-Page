import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PawPrint, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { toast } = useToast();

    const navItems = ["Servicios", "Nosotros", "Contacto"];

    const handleNavClick = () => {
        toast({
            title: "¡Próximamente!",
            description: "🚧 ¡Esta función aún no está implementada, pero no te preocupes! Puedes solicitarla en tu próximo mensaje. 🚀",
        });
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 py-4 px-6 md:px-12 glassmorphism"
        >
            <div className="container mx-auto flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <PawPrint className="text-pink-500 h-8 w-8" />
                    <span className="text-xl font-bold text-gray-800">Perrynice</span>
                </div>

                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-600 hover:text-pink-500 transition-colors duration-300 font-medium">
                            {item}
                        </a>
                    ))}
                </nav>

                <div className="hidden md:block">
                    <Button onClick={handleNavClick} className="bg-pink-500 hover:bg-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
                        Agendar Cita
                    </Button>
                </div>

                <div className="md:hidden">
                    <Button onClick={() => setIsOpen(!isOpen)} variant="ghost" size="icon">
                        {isOpen ? <X className="h-6 w-6 text-gray-800" /> : <Menu className="h-6 w-6 text-gray-800" />}
                    </Button>
                </div>
            </div>

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden mt-4 bg-white/80 backdrop-blur-sm rounded-lg p-4 flex flex-col items-center gap-4"
                >
                    {navItems.map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-pink-500 transition-colors duration-300 font-medium w-full text-center py-2">
                            {item}
                        </a>
                    ))}
                    <Button onClick={handleNavClick} className="bg-pink-500 hover:bg-pink-600 text-white rounded-full shadow-lg w-full mt-2">
                        Agendar Cita
                    </Button>
                </motion.div>
            )}
        </motion.header>
    );
};

export default Header;