// src/components/PricingTable.tsx
import React, { useEffect, useState, useMemo } from 'react';
import { Sparkles, Tag, Clock, Calendar, TrendingUp, Star } from 'lucide-react';
import { useSiteData } from '../contexts';

// Interfaces baseadas na estrutura real dos dados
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

interface PricingTableProps {
    isLoading?: boolean;
    error?: string | null;
}

const currencySymbols: Record<string, string> = {
    AOA: 'Kz',
    USD: '$',
    EUR: '€',
    BRL: 'R$',
};

const formatPrice = (value: string, currency: string): string => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return value;

    const symbol = currencySymbols[currency] || currency;
    return `${numValue.toLocaleString('pt-AO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${symbol}`;
};

const getBadgeStyle = (badge: string | null): string => {
    if (!badge) return '';

    const badgeStyles: Record<string, string> = {
        'Novo': 'bg-green-500',
        'Promoção': 'bg-red-500',
        'Premium': 'bg-gradient-to-r from-amber-500 to-rose-500',
        'Popular': 'bg-blue-500',
        'Limited': 'bg-purple-500',
    };

    return badgeStyles[badge] || 'bg-gray-500';
};

const PricingTable: React.FC<PricingTableProps> = ({
    isLoading: externalLoading,
    error: externalError
}) => {
    const [priceLists, setPriceLists] = useState<PriceListGroup[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedList, setSelectedList] = useState<number | null>(null);
    const { SiteData } = useSiteData();

    useEffect(() => {
        if (SiteData?.price_list_groups) {
            const activeGroups = SiteData.price_list_groups.filter(group => group.is_active);
            setPriceLists(activeGroups);
            setIsLoading(externalLoading || false);
            setError(externalError || null);

            if (activeGroups.length > 0 && !selectedList) {
                setSelectedList(activeGroups[0].id);
            }
        }
    }, [SiteData?.price_list_groups, externalLoading, externalError, selectedList]);

    const activePriceList = useMemo(() =>
        priceLists.find(list => list.id === selectedList && list.is_active),
        [priceLists, selectedList]
    );

    const activeItems = useMemo(() =>
        activePriceList?.items
            .filter(item => item.is_active)
            .sort((a, b) => a.sort_order - b.sort_order) || [],
        [activePriceList]
    );

    // Group items by category (se houver categorias nos títulos)
    const groupedItems = useMemo(() => {
        const groups: Record<string, PriceListItem[]> = {
            'Serviços': [],
            'Produtos': [],
            'Pacotes': []
        };

        activeItems.forEach(item => {
            const titleLower = item.title.toLowerCase();
            if (titleLower.includes('pacote') || titleLower.includes('kit') || titleLower.includes('combo')) {
                groups['Pacotes'].push(item);
            } else if (titleLower.includes('produto') || titleLower.includes('prod')) {
                groups['Produtos'].push(item);
            } else {
                groups['Serviços'].push(item);
            }
        });

        // Remover grupos vazios
        return Object.fromEntries(
            Object.entries(groups).filter(([_, items]) => items.length > 0)
        );
    }, [activeItems]);

    if (isLoading) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-rose-500 border-t-transparent"></div>
                    <p className="mt-4 text-gray-600">A carregar tabela de preços...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
                        <TrendingUp className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Erro ao carregar preços</h3>
                    <p className="text-gray-600 text-sm">{error}</p>
                </div>
            </div>
        );
    }

    if (priceLists.length === 0) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                    <Sparkles className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">Nenhuma lista de preços disponível no momento.</p>
                </div>
            </div>
        );
    }

    return (
        <section className="py-16 md:py-24 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-4">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span className="text-sm font-medium text-amber-400">Tabela de Preços</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Nossos Serviços
                    </h2>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                        Preços competitivos com a melhor qualidade do mercado
                    </p>
                </div>

                {/* Price List Selector */}
                {priceLists.length > 1 && (
                    <div className="flex flex-wrap justify-center gap-3 mb-10">
                        {priceLists.map(list => (
                            <button
                                key={list.id}
                                onClick={() => setSelectedList(list.id)}
                                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${selectedList === list.id
                                        ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-lg scale-105'
                                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                                    }`}
                            >
                                {list.title}
                            </button>
                        ))}
                    </div>
                )}

                {/* Active Price List */}
                {activePriceList && (
                    <div className="max-w-4xl mx-auto">
                        {/* Header Card */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/20">
                            <div className="flex items-start justify-between flex-wrap gap-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">
                                        {activePriceList.title}
                                    </h3>
                                    {activePriceList.description && (
                                        <p className="text-gray-300">{activePriceList.description}</p>
                                    )}
                                </div>
                                <div className="px-4 py-2 bg-amber-500/20 rounded-lg border border-amber-500/30">
                                    <span className="text-amber-400 font-semibold">
                                        Moeda: AOA (Kz)
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Items Grid - Grouped by category */}
                        {Object.entries(groupedItems).map(([category, items]) => (
                            <div key={category} className="mb-8">
                                <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                                    <Star className="w-5 h-5 text-amber-400" />
                                    {category}
                                </h4>
                                <div className="space-y-4">
                                    {items.map((item) => (
                                        <div
                                            key={item.id}
                                            className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 ${item.is_highlighted ? 'ring-2 ring-amber-500' : ''
                                                }`}
                                        >
                                            {/* Gradient Border Effect */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl -z-10" />

                                            <div className="relative bg-white rounded-2xl m-px p-6">
                                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                                    {/* Left Side - Info */}
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                                                            <h4 className="text-xl font-bold text-gray-800">
                                                                {item.title}
                                                            </h4>
                                                            {item.badge && (
                                                                <span className={`inline-flex items-center gap-1 px-2 py-1 ${getBadgeStyle(item.badge)} text-white text-xs font-bold rounded-full`}>
                                                                    <Tag className="w-3 h-3" />
                                                                    {item.badge}
                                                                </span>
                                                            )}
                                                            {item.is_highlighted && (
                                                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-amber-500 to-rose-500 text-white text-xs font-bold rounded-full">
                                                                    <Star className="w-3 h-3" />
                                                                    Destaque
                                                                </span>
                                                            )}
                                                        </div>

                                                        {item.description && (
                                                            <p className="text-gray-600 text-sm mb-2">
                                                                {item.description}
                                                            </p>
                                                        )}

                                                        {item.price_label && (
                                                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                                                <Clock className="w-3 h-3" />
                                                                <span>{item.price_label}</span>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Right Side - Price */}
                                                    <div className="text-right">
                                                        <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-rose-500">
                                                            {formatPrice(item.price, 'AOA')}
                                                        </div>
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            preço por serviço
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {activeItems.length === 0 && (
                            <div className="text-center py-12 bg-white/5 rounded-2xl">
                                <p className="text-gray-400">
                                    Nenhum item disponível nesta lista de preços no momento.
                                </p>
                            </div>
                        )}

                        {/* Footer Note */}
                        <div className="mt-8 text-center">
                            <p className="text-gray-400 text-sm">
                                * Os preços podem sofrer alterações. Consulte-nos para mais informações.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default PricingTable;