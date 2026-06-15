// src/components/NailServices.tsx
import React, { useState, useMemo } from 'react';
import { Hand, Footprints, Sparkles, Gift, Star, Clock, ChevronDown, ChevronUp, Filter } from 'lucide-react';
import type { NailServicesProps, ServiceItem } from '../types';
import { useSiteData } from '../contexts';

const NailServices: React.FC<NailServicesProps> = ({
    isLoading,
    error
}) => {
    const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['adult']));
    const [selectedType, setSelectedType] = useState<'all' | 'manicure' | 'pedicure'>('all');
    const [showPremiumOnly, setShowPremiumOnly] = useState(false);
    const { SiteData } = useSiteData();

    const toggleSection = (section: string) => {
        setExpandedSections(prev => {
            const newSet = new Set(prev);
            if (newSet.has(section)) {
                newSet.delete(section);
            } else {
                newSet.add(section);
            }
            return newSet;
        });
    };

    // Extract and categorize services from price lists
    const services = useMemo(() => {
        if (!SiteData?.price_list_groups?.length) return { adult: [], kids: [] };

        const adultServices: ServiceItem[] = [];
        const kidsServices: ServiceItem[] = [];

        SiteData.price_list_groups.forEach(list => {
            if (!list.items) return; // Verifica se items existe
            
            list.items.forEach(item => {
                if (!item.is_active) return;

                // Determine if it's a nail service based on name patterns
                const isNailService = item.title.toLowerCase().includes('unha') ||
                    item.title.toLowerCase().includes('manicure') ||
                    item.title.toLowerCase().includes('pedicure') ||
                    item.title.toLowerCase().includes('nail') ||
                    item.title.toLowerCase().includes('cutícula') ||
                    item.title.toLowerCase().includes('esmaltação');

                if (!isNailService) return;

                const serviceItem: ServiceItem = {
                    id: item.id,
                    name: item.title,
                    currency: 'AOA', // Moeda padrão
                    minQuantity: 1,
                    validUntil: new Date(), // Data padrão
                    category: item.title.toLowerCase().includes('infantil') ||
                        item.title.toLowerCase().includes('kids') ||
                        item.title.toLowerCase().includes('criança') ? 'kids' : 'adult',
                    serviceType: item.title.toLowerCase().includes('pedicure') ? 'pedicure' :
                        item.title.toLowerCase().includes('manicure') ? 'manicure' : 'both',
                    isPremium: item.title.toLowerCase().includes('premium') ||
                        item.title.toLowerCase().includes('luxo') ||
                        item.title.toLowerCase().includes('spa'),
                    price: item.price ? parseFloat(item.price) : undefined,
                    description: item.description || undefined
                };

                if (serviceItem.category === 'adult') {
                    adultServices.push(serviceItem);
                } else {
                    kidsServices.push(serviceItem);
                }
            });
        });

        // Sort by premium status and name
        const sortServices = (services: ServiceItem[]) => {
            return services.sort((a, b) => {
                if (a.isPremium && !b.isPremium) return -1;
                if (!a.isPremium && b.isPremium) return 1;
                return a.name.localeCompare(b.name);
            });
        };

        return {
            adult: sortServices(adultServices),
            kids: sortServices(kidsServices)
        };
    }, [SiteData?.price_list_groups]);

    // Filter services based on selected type and premium filter
    const filteredAdultServices = useMemo(() => {
        let filtered = services.adult;

        if (selectedType !== 'all') {
            filtered = filtered.filter(s => s.serviceType === selectedType || s.serviceType === 'both');
        }

        if (showPremiumOnly) {
            filtered = filtered.filter(s => s.isPremium);
        }

        return filtered;
    }, [services.adult, selectedType, showPremiumOnly]);

    const hasFilters = selectedType !== 'all' || showPremiumOnly;

    if (isLoading) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-rose-500 border-t-transparent"></div>
                    <p className="mt-4 text-gray-600">A carregar serviços de manicure...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
                        <Hand className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Erro ao carregar serviços</h3>
                    <p className="text-gray-600 text-sm">{error}</p>
                </div>
            </div>
        );
    }

    const hasServices = services.adult.length > 0 || services.kids.length > 0;

    if (!hasServices) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                    <Hand className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">Nenhum serviço de manicure disponível no momento.</p>
                </div>
            </div>
        );
    }

    return (
        <section id="manicure" className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 mb-4">
                        <Hand className="w-4 h-4 text-rose-600" />
                        <span className="text-sm font-medium text-rose-600">Cuidados Especiais</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        Manicure & Pedicure
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Cuidados especiais para suas mãos e pés com técnicas modernas e produtos de qualidade premium
                    </p>
                </div>

                {/* Filters - Only show if there are adult services */}
                {services.adult.length > 0 && (
                    <div className="max-w-3xl mx-auto mb-10">
                        <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-4">
                            <div className="flex flex-wrap items-center justify-center gap-3">
                                <Filter className="w-4 h-4 text-rose-500" />

                                <button
                                    onClick={() => setSelectedType('all')}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedType === 'all'
                                        ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-md'
                                        : 'bg-white text-gray-700 hover:bg-rose-100'
                                        }`}
                                >
                                    Todos
                                </button>

                                <button
                                    onClick={() => setSelectedType('manicure')}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedType === 'manicure'
                                        ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-md'
                                        : 'bg-white text-gray-700 hover:bg-rose-100'
                                        }`}
                                >
                                    Manicure
                                </button>

                                <button
                                    onClick={() => setSelectedType('pedicure')}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedType === 'pedicure'
                                        ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-md'
                                        : 'bg-white text-gray-700 hover:bg-rose-100'
                                        }`}
                                >
                                    Pedicure
                                </button>

                                <div className="h-6 w-px bg-rose-200" />

                                <button
                                    onClick={() => setShowPremiumOnly(!showPremiumOnly)}
                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${showPremiumOnly
                                        ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-md'
                                        : 'bg-white text-gray-700 hover:bg-rose-100'
                                        }`}
                                >
                                    <Star className="w-3 h-3" />
                                    {showPremiumOnly ? 'Premium ✓' : 'Apenas Premium'}
                                </button>

                                {hasFilters && (
                                    <button
                                        onClick={() => {
                                            setSelectedType('all');
                                            setShowPremiumOnly(false);
                                        }}
                                        className="text-xs text-rose-500 hover:text-rose-700 underline"
                                    >
                                        Limpar filtros
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Adult Services Section */}
                    {services.adult.length > 0 && (
                        <div className="group">
                            <button
                                onClick={() => toggleSection('adult')}
                                className="w-full bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                                            <Hand className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="text-left">
                                            <h3 className="text-2xl font-bold text-white">Serviços Adultos</h3>
                                            <p className="text-white/90 text-sm mt-1">
                                                {filteredAdultServices.length} serviço(s) disponível(is)
                                            </p>
                                        </div>
                                    </div>
                                    {expandedSections.has('adult') ? (
                                        <ChevronUp className="w-6 h-6 text-white" />
                                    ) : (
                                        <ChevronDown className="w-6 h-6 text-white" />
                                    )}
                                </div>
                            </button>

                            {expandedSections.has('adult') && (
                                <div className="mt-4 bg-white rounded-2xl shadow-lg overflow-hidden animate-fade-in">
                                    {filteredAdultServices.length === 0 ? (
                                        <div className="p-8 text-center">
                                            <p className="text-gray-500">Nenhum serviço encontrado com os filtros selecionados.</p>
                                        </div>
                                    ) : (
                                        <div className="divide-y divide-gray-100">
                                            {filteredAdultServices.map((service) => (
                                                <div
                                                    key={service.id}
                                                    className={`p-5 hover:bg-gradient-to-r hover:from-rose-50 hover:to-pink-50 transition-all duration-300 ${service.isPremium ? 'border-l-4 border-l-amber-500' : ''
                                                        }`}
                                                >
                                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 flex-wrap mb-1">
                                                                <span className="font-semibold text-gray-800 text-lg">
                                                                    {service.name}
                                                                </span>
                                                                {service.isPremium && (
                                                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-amber-500 to-rose-500 text-white text-xs font-bold rounded-full">
                                                                        <Star className="w-3 h-3" />
                                                                        Premium
                                                                    </span>
                                                                )}
                                                                {service.serviceType !== 'both' && (
                                                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                                                                        {service.serviceType === 'manicure' ? 'Mãos' : 'Pés'}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            {service.description && (
                                                                <p className="text-gray-500 text-sm mt-1">{service.description}</p>
                                                            )}

                                                            <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                                                                {service.minQuantity > 1 && (
                                                                    <span>Mínimo: {service.minQuantity} un.</span>
                                                                )}
                                                                {service.validUntil && (
                                                                    <div className="flex items-center gap-1">
                                                                        <Clock className="w-3 h-3" />
                                                                        <span>Válido até {service.validUntil.toLocaleDateString('pt-AO')}</span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="text-right">
                                                            {service.discount ? (
                                                                <div className="space-y-1">
                                                                    <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-rose-500">
                                                                        {service.discount}% OFF
                                                                    </div>
                                                                    {service.price && (
                                                                        <div className="text-sm text-gray-400 line-through">
                                                                            {service.price.toLocaleString()} {service.currency}
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            ) : service.price ? (
                                                                <div className="text-2xl font-bold text-rose-500">
                                                                    {service.price.toLocaleString()} <span className="text-sm">{service.currency}</span>
                                                                </div>
                                                            ) : (
                                                                <div className="text-sm text-gray-500">Sob consulta</div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Kids Services Section */}
                    {services.kids.length > 0 && (
                        <div className="group">
                            <button
                                onClick={() => toggleSection('kids')}
                                className="w-full bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                                            <Footprints className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="text-left">
                                            <h3 className="text-2xl font-bold text-white">Área Infantil</h3>
                                            <p className="text-white/90 text-sm mt-1">
                                                {services.kids.length} serviço(s) disponível(is)
                                            </p>
                                        </div>
                                    </div>
                                    {expandedSections.has('kids') ? (
                                        <ChevronUp className="w-6 h-6 text-white" />
                                    ) : (
                                        <ChevronDown className="w-6 h-6 text-white" />
                                    )}
                                </div>
                            </button>

                            {expandedSections.has('kids') && (
                                <div className="mt-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg overflow-hidden animate-fade-in">
                                    <div className="p-6">
                                        <div className="space-y-4">
                                            {services.kids.map((service) => (
                                                <div
                                                    key={service.id}
                                                    className="bg-white rounded-xl p-4 hover:shadow-md transition-all duration-300"
                                                >
                                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                                                        <div className="flex-1">
                                                            <span className="font-semibold text-gray-800 text-lg block mb-1">
                                                                {service.name}
                                                            </span>
                                                            {service.description && (
                                                                <p className="text-gray-500 text-sm">{service.description}</p>
                                                            )}
                                                        </div>

                                                        <div className="text-right">
                                                            {service.discount ? (
                                                                <>
                                                                    <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-rose-500">
                                                                        {service.discount}% OFF
                                                                    </div>
                                                                    {service.price && (
                                                                        <div className="text-sm text-gray-400 line-through">
                                                                            {service.price.toLocaleString()} {service.currency}
                                                                        </div>
                                                                    )}
                                                                </>
                                                            ) : service.price ? (
                                                                <div className="text-xl font-bold text-amber-500">
                                                                    {service.price.toLocaleString()} <span className="text-sm">{service.currency}</span>
                                                                </div>
                                                            ) : (
                                                                <div className="text-sm text-gray-500">Sob consulta</div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Special note for kids area */}
                                        <div className="mt-6 p-4 bg-gradient-to-r from-amber-100 to-orange-100 rounded-xl">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-white rounded-full">
                                                    <Gift className="w-5 h-5 text-amber-500" />
                                                </div>
                                                <div>
                                                    <p className="text-amber-800 font-semibold text-sm">
                                                        Ambiente acolhedor e especializado para crianças
                                                    </p>
                                                    <p className="text-amber-700 text-xs mt-1">
                                                        • Cadeiras adaptadas • Produtos hipoalergênicos • Profissionais treinados
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Promotional Banner */}
                <div className="mt-12 bg-gradient-to-r from-rose-500 via-amber-500 to-rose-500 rounded-2xl p-6 md:p-8 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm mb-4">
                        <Sparkles className="w-4 h-4 text-white" />
                        <span className="text-white text-sm font-medium">Oferta Especial</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                        Pacote Manicure + Pedicure
                    </h3>
                    <p className="text-white/90 mb-6">
                        Cuide das mãos e pés com um desconto especial em serviços combinados
                    </p>
                    <button className="px-8 py-3 bg-white text-rose-500 rounded-full font-bold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                        Agendar Agora
                    </button>
                </div>

                {/* Footer note */}
                <div className="text-center mt-8">
                    <p className="text-gray-500 text-sm">
                        * Produtos de alta qualidade e profissionais experientes para garantir os melhores resultados
                    </p>
                </div>
            </div>
        </section>
    );
};

export default NailServices;