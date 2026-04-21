// src/components/Footer.tsx
import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white py-8 sm:py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="col-span-1 sm:col-span-2 lg:col-span-2">
                        <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                            <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500" />
                            <span className="text-xl sm:text-2xl font-bold">ESPAÇO ESTÉTICO MALACA</span>
                        </div>
                        <p className="text-gray-400 text-sm sm:text-base">
                            Desconecta do mundo, reconecta contigo. A melhor experiência de bem-estar é você.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Serviços</h4>
                        <ul className="space-y-1 sm:space-y-2 text-gray-400 text-sm sm:text-base">
                            <li className="hover:text-rose-400 transition-colors cursor-pointer">Cabelo</li>
                            <li className="hover:text-rose-400 transition-colors cursor-pointer">Manicure & Pedicure</li>
                            <li className="hover:text-rose-400 transition-colors cursor-pointer">Tranças</li>
                            <li className="hover:text-rose-400 transition-colors cursor-pointer">Penteados</li>
                            <li className="hover:text-rose-400 transition-colors cursor-pointer">Hidratação</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Contato</h4>
                        <ul className="space-y-1 sm:space-y-2 text-gray-400 text-sm sm:text-base">
                            <li>+244 949496553</li>
                            <li>espacoesteticomalaca@gmail.com</li>
                            <li>Luanda, Angola</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-gray-400 text-xs sm:text-sm">
                    <p className="flex items-center justify-center space-x-1">
                        <span>&copy; 2024 ESPAÇO ESTÉTICO MALACA.</span>
                        <span>Todos os direitos reservados.</span>
                        <Heart className="w-3 h-3 text-rose-500 inline-block ml-1" />
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;