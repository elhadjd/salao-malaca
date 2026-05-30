// src/components/PricingTable.tsx
import React, { useEffect, useState } from 'react';
import { specialServices } from '../data/servicesData';
import { siteService } from '../api/site-service';
import { normalizePriceGroups } from '../api/site-content';
import type { PriceGroup, PriceItem } from '../types';

const fallbackPriceGroups: PriceGroup[] = [
    {
        id: 'local-special-services',
        title: 'Serviços Especiais',
        description: 'Serviços personalizados com atenção aos detalhes para um resultado impecável',
        items: specialServices.map((service, index) => ({
            id: String(index),
            title: service.name,
            price: service.price,
        })),
    },
];

const formatPrice = (price: PriceItem['price']): string =>
    typeof price === 'number' ? `${price.toLocaleString('pt-AO')} KZS` : price;

const PricingTable: React.FC = () => {
    const [priceGroups, setPriceGroups] = useState<PriceGroup[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const loadPrices = async (): Promise<void> => {
            try {
                setIsLoading(true);
                setError(null);

                const response = await siteService.getPrices();

                if (!isMounted) {
                    return;
                }

                if (!response.success) {
                    throw new Error(response.message || 'Erro ao carregar preços.');
                }

                setPriceGroups(normalizePriceGroups(response.data));
            } catch (err) {
                if (!isMounted) {
                    return;
                }

                console.error('Erro ao carregar preços:', err);
                setPriceGroups(fallbackPriceGroups);
                setError('Não foi possível carregar os preços da API. A mostrar dados locais temporariamente.');
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadPrices();

        return () => {
            isMounted = false;
        };
    }, []);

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
                    {error && (
                        <p className="text-amber-300 text-xs sm:text-sm mt-3">
                            {error}
                        </p>
                    )}
                </div>

                {isLoading ? (
                    <div className="text-center text-gray-300">A carregar preços...</div>
                ) : priceGroups.length > 0 ? (
                    <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
                        {priceGroups.map((group) => (
                            <div key={group.id} className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                                <div className="bg-gradient-to-r from-rose-500 to-amber-500 px-4 sm:px-6 py-4">
                                    <h3 className="text-xl sm:text-2xl font-bold text-white">{group.title}</h3>
                                    {group.description && (
                                        <p className="text-white/90 text-sm sm:text-base mt-1">{group.description}</p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                                    {group.items.map((service, idx) => (
                                        <div
                                            key={service.id}
                                            className={`flex flex-col gap-1 p-3 sm:p-4 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                                                } hover:bg-rose-50 transition-colors border-b border-gray-100`}
                                        >
                                            <div className="flex justify-between items-center gap-4">
                                                <span className="font-medium text-gray-800 text-sm sm:text-base">{service.title}</span>
                                                <span className="text-rose-500 font-bold text-sm sm:text-base whitespace-nowrap">
                                                    {formatPrice(service.price)}
                                                </span>
                                            </div>
                                            {service.description && (
                                                <p className="text-xs text-gray-500">{service.description}</p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-300">Nenhum preço disponível no momento.</div>
                )}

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