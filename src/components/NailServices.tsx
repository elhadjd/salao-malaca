// src/components/NailServices.tsx
import React from 'react';
import { Footprints, Hand, Sparkles } from 'lucide-react';
import { nailServices, kidsNailServices } from '../data/servicesData';

const NailServices: React.FC = () => {
    return (
        <section id="manicure" className="py-12 sm:py-16 md:py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
                        Manicure & Pedicure
                    </h2>
                    <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
                        Cuidados especiais para suas mãos e pés com técnicas modernas e produtos de qualidade
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                    {/* Adult Services */}
                    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition-shadow">
                        <div className="flex items-center mb-4 sm:mb-6">
                            <Hand className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500 mr-2 sm:mr-3" />
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Serviços Adultos</h3>
                        </div>
                        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
                            {nailServices.map((service, idx) => (
                                <div key={idx} className="flex justify-between items-center border-b border-rose-200 pb-2">
                                    <span className="text-gray-700 text-sm sm:text-base">{service.name}</span>
                                    <span className="text-rose-500 font-bold text-sm sm:text-base">{service.price.toLocaleString()} KZS</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Kids Services */}
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition-shadow">
                        <div className="flex items-center mb-4 sm:mb-6">
                            <Footprints className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500 mr-2 sm:mr-3" />
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Área Infantil</h3>
                        </div>
                        <div className="space-y-3 sm:space-y-4">
                            {kidsNailServices.map((service, idx) => (
                                <div key={idx} className="flex justify-between items-center border-b border-amber-200 pb-2">
                                    <span className="text-gray-700 text-sm sm:text-base">{service.name}</span>
                                    <span className="text-amber-500 font-bold text-sm sm:text-base">{service.price.toLocaleString()} KZS</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-white rounded-lg">
                            <div className="flex items-center justify-center space-x-2">
                                <Sparkles className="w-4 h-4 text-amber-500" />
                                <p className="text-xs sm:text-sm text-gray-600 text-center">
                                    Ambiente acolhedor e especializado para as crianças se sentirem confortáveis
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NailServices;