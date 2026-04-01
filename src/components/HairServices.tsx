// src/components/HairServices.tsx
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { hairCategories } from '../data/servicesData';

const HairServices: React.FC = () => {
    const [expandedCategories, setExpandedCategories] = useState<number[]>([]);

    const toggleCategory = (index: number): void => {
        setExpandedCategories(prev =>
            prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
        );
    };

    return (
        <section id="cabelo" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-rose-50 to-amber-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
                        Serviços de Cabelo
                    </h2>
                    <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
                        Profissionais especializados para transformar seu visual com as últimas tendências
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {hairCategories.map((category, idx) => (
                        <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                            <button
                                onClick={() => toggleCategory(idx)}
                                className="w-full bg-gradient-to-r from-rose-500 to-amber-500 px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center"
                            >
                                <h3 className="text-lg sm:text-xl font-bold text-white">{category.title}</h3>
                                {expandedCategories.includes(idx) ? (
                                    <ChevronUp className="w-5 h-5 text-white" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-white" />
                                )}
                            </button>

                            {expandedCategories.includes(idx) && (
                                <div className="p-4 sm:p-6 animate-fade-in">
                                    <ul className="space-y-3">
                                        {category.items.map((item, itemIdx) => (
                                            <li key={itemIdx} className="border-b border-gray-100 pb-2 last:border-0">
                                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                                                    <span className="font-medium text-gray-800 text-sm sm:text-base">{item.name}</span>
                                                    {item.price && (
                                                        <span className="text-rose-500 font-bold text-sm sm:text-base">{item.price.toLocaleString()} KZS</span>
                                                    )}
                                                    {item.priceRange && (
                                                        <span className="text-rose-500 font-bold text-sm sm:text-base">{item.priceRange} KZS</span>
                                                    )}
                                                    {item.prices && (
                                                        <div className="text-left sm:text-right">
                                                            {item.prices.curto && <span className="text-xs sm:text-sm text-gray-600 block">Curto: {item.prices.curto.toLocaleString()} KZS</span>}
                                                            {item.prices.medio && <span className="text-xs sm:text-sm text-gray-600 block">Médio: {item.prices.medio.toLocaleString()} KZS</span>}
                                                            {item.prices.comprido && <span className="text-xs sm:text-sm text-gray-600 block">Comprido: {item.prices.comprido.toLocaleString()} KZS</span>}
                                                        </div>
                                                    )}
                                                </div>
                                                {item.note && <p className="text-xs text-gray-500 mt-1">{item.note}</p>}
                                                {item.description && <p className="text-xs text-gray-500 mt-1">{item.description}</p>}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HairServices;