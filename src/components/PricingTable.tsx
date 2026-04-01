// src/components/PricingTable.tsx
import React from 'react';
import { specialServices } from '../data/servicesData';

const PricingTable: React.FC = () => {
    return (
        <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-900 to-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">
                        Serviços Especiais
                    </h2>
                    <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
                        Serviços personalizados com atenção aos detalhes para um resultado impecável
                    </p>
                </div>

                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                        {specialServices.map((service, idx) => (
                            <div
                                key={idx}
                                className={`flex justify-between items-center p-3 sm:p-4 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                                    } hover:bg-rose-50 transition-colors border-b border-gray-100`}
                            >
                                <span className="font-medium text-gray-800 text-sm sm:text-base">{service.name}</span>
                                <span className="text-rose-500 font-bold text-sm sm:text-base">
                                    {typeof service.price === 'number' ? `${service.price.toLocaleString()} KZS` : service.price}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-6 sm:mt-8">
                    <p className="text-gray-300 text-xs sm:text-sm">
                        * Os valores podem variar conforme avaliação e necessidades específicas do cliente
                    </p>
                </div>
            </div>
        </section>
    );
};

export default PricingTable;