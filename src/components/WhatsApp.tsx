// src/components/WhatsAppButton.tsx
import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
    const openWhatsApp = (): void => {
        window.open('https://wa.me/244949496553?text=Olá! Gostaria de mais informações sobre os serviços de ESPAÇO ESTÉTICO MALACA', '_blank');
    };

    return (
        <button
            onClick={openWhatsApp}
            className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 bg-green-500 text-white p-3 sm:p-4 rounded-full shadow-lg hover:bg-green-600 transition-all transform hover:scale-110 z-50 group"
            aria-label="WhatsApp"
        >
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="absolute right-full mr-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-xs sm:text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block">
                Fale conosco
            </span>
        </button>
    );
};

export default WhatsAppButton;