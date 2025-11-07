import React from 'react';
import { PawPrint, Instagram, Facebook, Twitter } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";
import { Button } from '@/components/ui/button';

const Footer = () => {
    const { toast } = useToast();
    
    const handleSocialClick = () => {
        toast({
            title: "¡Próximamente!",
            description: "🚧 ¡Esta función aún no está implementada, pero no te preocupes! Puedes solicitarla en tu próximo mensaje. 🚀",
        });
    };

    const socialLinks = [
        { icon: <Instagram className="h-5 w-5" />, name: 'Instagram' },
        { icon: <Facebook className="h-5 w-5" />, name: 'Facebook' },
        { icon: <Twitter className="h-5 w-5" />, name: 'Twitter' },
    ];

    return (
        <footer className="bg-white pt-12 pb-8">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-200 pt-8">
                    <div className="flex items-center gap-2 mb-4 md:mb-0">
                        <PawPrint className="text-pink-500 h-6 w-6" />
                        <span className="text-lg font-bold text-gray-800">Perrynice</span>
                    </div>
                    <p className="text-gray-500 text-sm mb-4 md:mb-0">
                        © {new Date().getFullYear()} Perrynice Clínica Veterinaria. Todos los derechos reservados.
                    </p>
                    <div className="flex gap-4">
                        {socialLinks.map((social) => (
                           <Button key={social.name} variant="ghost" size="icon" onClick={handleSocialClick} className="text-gray-500 hover:text-pink-500 hover:bg-pink-100 rounded-full">
                               {social.icon}
                           </Button>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;