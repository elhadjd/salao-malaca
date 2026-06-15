// src/components/HairServices.tsx
import React, { useState, useMemo } from 'react';
import { Scissors, Sparkles, Clock, Phone, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { useSiteData } from '../contexts';

export interface PriceListItem {
    id: number;
    site_id: number;
    site_price_list_group_id: number;
    company_reference: number;
    title: string;
    description: string | null;
    price: string;
    price_label: string | null;
    badge: string | null;
    sort_order: number;
    is_highlighted: boolean;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}

export interface PriceListGroup {
    id: number;
    site_id: number;
    company_reference: number;
    title: string;
    description: string | null;
    sort_order: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    items: PriceListItem[];
}

interface HairService {
    id: number;
    name: string;
    price: number | null;
    discount: number | null;
    currency: string;
    minQuantity: number;
    validUntil: Date;
    description?: string;
    badge?: string | null;
    is_highlighted?: boolean;
    sort_order?: number;
}

interface HairServicesProps {
    isLoading?: boolean;
    error?: string | null;
}

const HairServices: React.FC<HairServicesProps> = ({
    isLoading,
    error
}) => {
    const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['cortes', 'coloracao', 'tratamentos']));
    const { SiteData } = useSiteData();

    const services = useMemo(() => {
        if (!SiteData?.price_list_groups?.length) return [];

        // Extract services from price list items
        const servicesMap = new Map<number, HairService>();

        SiteData.price_list_groups.forEach(list => {
            if (!list.items) return;

            list.items.forEach(item => {
                if (item.is_active) {
                    servicesMap.set(item.id, {
                        id: item.id,
                        name: item.title,
                        price: item.price ? parseFloat(item.price) : null,
                        discount: null,
                        currency: 'AOA',
                        minQuantity: 1,
                        validUntil: new Date(),
                        description: item.description || undefined,
                        badge: item.badge,
                        is_highlighted: item.is_highlighted,
                        sort_order: item.sort_order
                    });
                }
            });
        });

        return Array.from(servicesMap.values());
    }, [SiteData?.price_list_groups]);

    const toggleCategory = (categoryId: string) => {
        setExpandedCategories(prev => {
            const newSet = new Set(prev);
            if (newSet.has(categoryId)) {
                newSet.delete(categoryId);
            } else {
                newSet.add(categoryId);
            }
            return newSet;
        });
    };

    // Group services by categories
    const categorizedServices = useMemo(() => {
        const categories = [
            {
                id: 'cortes',
                name: 'Cortes',
                icon: Scissors,
                services: services.filter(s =>
                    s.name.toLowerCase().includes('corte') ||
                    s.name.toLowerCase().includes('tesoura') ||
                    s.name.toLowerCase().includes('raspagem')
                )
            },
            {
                id: 'coloracao',
                name: 'Coloração',
                icon: Sparkles,
                services: services.filter(s =>
                    s.name.toLowerCase().includes('color') ||
                    s.name.toLowerCase().includes('tintura') ||
                    s.name.toLowerCase().includes('mechas') ||
                    s.name.toLowerCase().includes('luzes')
                )
            },
            {
                id: 'tratamentos',
                name: 'Tratamentos',
                icon: Clock,
                services: services.filter(s =>
                    s.name.toLowerCase().includes('tratamento') ||
                    s.name.toLowerCase().includes('hidratação') ||
                    s.name.toLowerCase().includes('nutrição') ||
                    s.name.toLowerCase().includes('reconstrução')
                )
            },
        ];

        return categories.filter(cat => cat.services.length > 0);
    }, [services]);

    if (isLoading) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-rose-500 border-t-transparent"></div>
                    <p className="mt-4 text-gray-600">A carregar serviços...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
                        <Scissors className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Erro ao carregar serviços</h3>
                    <p className="text-gray-600 text-sm">{error}</p>
                </div>
            </div>
        );
    }

    if (services.length === 0) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                    <Scissors className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">Nenhum serviço disponível no momento.</p>
                </div>
            </div>
        );
    }

    return (
        <section className="py-16 md:py-24 bg-gradient-to-br from-rose-50 to-amber-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 mb-4">
                        <Scissors className="w-4 h-4 text-rose-600" />
                        <span className="text-sm font-medium text-rose-600">Serviços Especializados</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        Serviços de Cabelo
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Profissionais experientes para transformar seu visual com as últimas tendências
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categorizedServices.map((category) => {
                        const Icon = category.icon;
                        const isExpanded = expandedCategories.has(category.id);

                        return (
                            <div
                                key={category.id}
                                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
                            >
                                {/* Category Header */}
                                <button
                                    onClick={() => toggleCategory(category.id)}
                                    className="w-full bg-gradient-to-r from-rose-500 to-amber-500 px-6 py-4 flex items-center justify-between group-hover:from-rose-600 group-hover:to-amber-600 transition-all duration-300"
                                >
                                    <div className="flex items-center gap-3">
                                        <Icon className="w-6 h-6 text-white" />
                                        <h3 className="text-xl font-bold text-white">
                                            {category.name}
                                        </h3>
                                        <span className="text-white/80 text-sm">
                                            ({category.services.length})
                                        </span>
                                    </div>
                                    {isExpanded ? (
                                        <ChevronUp className="w-5 h-5 text-white" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-white" />
                                    )}
                                </button>

                                {/* Services List */}
                                {isExpanded && (
                                    <div className="p-6 animate-fade-in">
                                        <ul className="space-y-4">
                                            {category.services.map((service) => (
                                                <li
                                                    key={service.id}
                                                    className="border-b border-gray-100 pb-3 last:border-0 last:pb-0 hover:bg-gradient-to-r hover:from-rose-50 hover:to-transparent -mx-2 px-2 rounded-lg transition-all duration-300"
                                                >
                                                    <div className="flex justify-between items-start gap-3">
                                                        <div className="flex-1">
                                                            <span className="font-semibold text-gray-800 block mb-1">
                                                                {service.name}
                                                            </span>
                                                            {service.description && (
                                                                <p className="text-xs text-gray-500 mt-0.5">
                                                                    {service.description}
                                                                </p>
                                                            )}
                                                            {service.badge && (
                                                                <span className="inline-block mt-1 px-2 py-0.5 bg-gradient-to-r from-amber-400 to-rose-400 text-white text-xs rounded-full">
                                                                    {service.badge}
                                                                </span>
                                                            )}
                                                            {service.minQuantity > 1 && (
                                                                <span className="text-xs text-gray-500 block mt-1">
                                                                    Mínimo: {service.minQuantity} unidade(s)
                                                                </span>
                                                            )}
                                                            {service.validUntil && (
                                                                <div className="flex items-center gap-1 mt-1">
                                                                    <Clock className="w-3 h-3 text-amber-500" />
                                                                    <span className="text-xs text-gray-500">
                                                                        Válido até {service.validUntil.toLocaleDateString('pt-AO')}
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="text-right">
                                                            {service.discount ? (
                                                                <>
                                                                    <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-rose-500">
                                                                        {service.discount}% OFF
                                                                    </div>
                                                                    {service.price && (
                                                                        <div className="text-xs text-gray-400 line-through">
                                                                            {service.price.toLocaleString()} {service.currency}
                                                                        </div>
                                                                    )}
                                                                </>
                                                            ) : service.price ? (
                                                                <div className="text-xl font-bold text-rose-500">
                                                                    {service.price.toLocaleString()} <span className="text-xs">{service.currency}</span>
                                                                </div>
                                                            ) : (
                                                                <div className="text-sm text-gray-500">
                                                                    Sob consulta
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Call to Action */}
                <div className="mt-12 text-center">
                    <div className="inline-flex flex-col sm:flex-row gap-4">
                        <a
                            href="tel:+244123456789"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <Phone className="w-4 h-4" />
                            Agende seu horário
                        </a>
                        <a
                            href="#mapa"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-800 rounded-full font-semibold border-2 border-rose-500 hover:bg-rose-50 transition-all duration-300"
                        >
                            <MapPin className="w-4 h-4 text-rose-500" />
                            Encontre-nos
                        </a>
                    </div>
                    <p className="text-gray-500 text-sm mt-4">
                        * Agendamento sujeito à disponibilidade. Consulte condições.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default HairServices;