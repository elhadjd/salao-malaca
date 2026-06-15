// src/components/Gallery.tsx
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, Calendar, Heart } from 'lucide-react';
import type { MediaAsset, MediaGroup } from '../types';
import { useSiteData } from '../contexts';
import { API_BASE_URL } from '../api/config';

interface GalleryProps {
    mediaGroups?: MediaGroup[];
    isLoading?: boolean;
    error?: string | null;
}

const Gallery: React.FC<GalleryProps> = ({
    isLoading: externalLoading,
    error: externalError
}) => {
    const [mediaGroups, setMediaGroups] = useState<MediaGroup[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedMedia, setSelectedMedia] = useState<{ group: MediaGroup; media: MediaAsset } | null>(null);
    const [likedItems, setLikedItems] = useState<Set<number>>(new Set());
    const { SiteData } = useSiteData();

    useEffect(() => {
        if (SiteData?.media_groups) {
            const activeGroups = SiteData.media_groups.filter(group => group.is_active);
            setMediaGroups(activeGroups);
            setIsLoading(externalLoading || false);
            setError(externalError || null);
        }
    }, [SiteData?.media_groups, externalLoading, externalError]);

    // CORRIGIDO: usando flatMap para evitar conflito de nomes
    const flatMedia = useMemo(() => {
        return mediaGroups.flatMap(group =>
            group.media_assets
                .filter(mediaItem => mediaItem.is_active)
                .sort((a, b) => a.sort_order - b.sort_order)
                .map((mediaItem, idx) => ({
                    group,
                    media: mediaItem,
                    index: idx
                }))
        );
    }, [mediaGroups]);

    const currentIndex = selectedMedia
        ? flatMedia.findIndex(item => item.media.id === selectedMedia.media.id)
        : -1;

    const handleNext = useCallback(() => {
        if (currentIndex < flatMedia.length - 1) {
            setSelectedMedia(flatMedia[currentIndex + 1]);
        }
    }, [currentIndex, flatMedia]);

    const handlePrev = useCallback(() => {
        if (currentIndex > 0) {
            setSelectedMedia(flatMedia[currentIndex - 1]);
        }
    }, [currentIndex, flatMedia]);

    const handleLike = useCallback((mediaId: number) => {
        setLikedItems(prev => {
            const newSet = new Set(prev);
            if (newSet.has(mediaId)) {
                newSet.delete(mediaId);
            } else {
                newSet.add(mediaId);
            }
            return newSet;
        });
    }, []);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (selectedMedia) {
            if (e.key === 'ArrowLeft') handlePrev();
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'Escape') setSelectedMedia(null);
        }
    }, [selectedMedia, handlePrev, handleNext]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    if (isLoading) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-rose-500 border-t-transparent"></div>
                    <p className="mt-4 text-gray-600">A carregar galeria...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
                        <ZoomIn className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Erro ao carregar galeria</h3>
                    <p className="text-gray-600 text-sm">{error}</p>
                </div>
            </div>
        );
    }

    if (mediaGroups.length === 0) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                    <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">Nenhuma imagem disponível no momento.</p>
                </div>
            </div>
        );
    }

    return (
        <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-rose-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 mb-4">
                        <Calendar className="w-4 h-4 text-rose-600" />
                        <span className="text-sm font-medium text-rose-600">Nossos Trabalhos</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        Galeria de Serviços
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Conheça alguns dos nossos melhores trabalhos e inspire-se
                    </p>
                </div>

                {/* Gallery Grid */}
                <div className="space-y-16">
                    {mediaGroups.map((group) => (
                        <div key={group.id}>
                            {/* Group Header */}
                            <div className="mb-6 text-center">
                                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                                    {group.name}
                                </h3>
                                {group.description && (
                                    <p className="text-gray-600">{group.description}</p>
                                )}
                            </div>

                            {/* Masonry Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {group.media_assets
                                    .filter(mediaItem => mediaItem.is_active)
                                    .sort((a, b) => a.sort_order - b.sort_order)
                                    .map((mediaItem) => (
                                        <div
                                            key={mediaItem.id}
                                            className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
                                            onClick={() => setSelectedMedia({ group, media: mediaItem })}
                                        >
                                            {/* Media Container */}
                                            <div className="relative aspect-square overflow-hidden">
                                                {mediaItem.type === 'video' ? (
                                                    <video
                                                        src={`${API_BASE_URL}${mediaItem.media_url}`}
                                                        poster={mediaItem.thumbnail_url || undefined}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                        muted
                                                        playsInline
                                                        preload="metadata"
                                                    />
                                                ) : (
                                                    <img
                                                        src={`${API_BASE_URL}${mediaItem.media_url}`}
                                                        alt={mediaItem.title || 'Gallery image'}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                        loading="lazy"
                                                    />
                                                )}

                                                {/* Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                                                    <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                                        <h4 className="text-white font-semibold text-lg mb-1">
                                                            {mediaItem.title}
                                                        </h4>
                                                        {mediaItem.description && (
                                                            <p className="text-gray-200 text-sm line-clamp-2">
                                                                {mediaItem.description}
                                                            </p>
                                                        )}

                                                        {/* Action Buttons */}
                                                        <div className="flex gap-2 mt-3">
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleLike(mediaItem.id);
                                                                }}
                                                                className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                                                            >
                                                                <Heart
                                                                    className={`w-4 h-4 transition-colors ${likedItems.has(mediaItem.id)
                                                                        ? 'fill-rose-500 text-rose-500'
                                                                        : 'text-white'
                                                                        }`}
                                                                />
                                                            </button>
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setSelectedMedia({ group, media: mediaItem });
                                                                }}
                                                                className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                                                            >
                                                                <ZoomIn className="w-4 h-4 text-white" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Featured Badge */}
                                                {mediaItem.is_featured && (
                                                    <div className="absolute top-3 right-3 px-2 py-1 bg-gradient-to-r from-amber-500 to-rose-500 rounded-full text-white text-xs font-semibold">
                                                        Destaque
                                                    </div>
                                                )}
                                            </div>

                                            {/* Title (visible on mobile) */}
                                            <div className="p-3 bg-white lg:hidden">
                                                <h4 className="font-semibold text-gray-800 text-sm">
                                                    {mediaItem.title}
                                                </h4>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Lightbox Modal */}
                {selectedMedia && (
                    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fade-in">
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedMedia(null)}
                            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
                            aria-label="Fechar"
                        >
                            <X className="w-8 h-8" />
                        </button>

                        {/* Navigation Buttons */}
                        <button
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                            className={`absolute left-4 text-white hover:text-gray-300 transition-colors z-10 ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                            aria-label="Anterior"
                        >
                            <ChevronLeft className="w-10 h-10" />
                        </button>

                        <button
                            onClick={handleNext}
                            disabled={currentIndex === flatMedia.length - 1}
                            className={`absolute right-4 text-white hover:text-gray-300 transition-colors z-10 ${currentIndex === flatMedia.length - 1 ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                            aria-label="Próximo"
                        >
                            <ChevronRight className="w-10 h-10" />
                        </button>

                        {/* Media Content */}
                        <div className="max-w-5xl max-h-[90vh] mx-4">
                            <div className="relative">
                                {selectedMedia.media.type === 'video' ? (
                                    <video
                                        src={`${API_BASE_URL}${selectedMedia.media.media_url}`}
                                        poster={selectedMedia.media.thumbnail_url || undefined}
                                        className="max-w-full max-h-[80vh] object-contain rounded-lg"
                                        controls
                                        autoPlay
                                    />
                                ) : (
                                    <img
                                        src={`${API_BASE_URL}${selectedMedia.media.media_url}`}
                                        alt={selectedMedia.media.title || 'Gallery image'}
                                        className="max-w-full max-h-[80vh] object-contain rounded-lg"
                                    />
                                )}

                                {/* Caption */}
                                <div className="mt-4 text-center">
                                    <h3 className="text-white text-xl font-semibold">
                                        {selectedMedia.media.title}
                                    </h3>
                                    {selectedMedia.media.description && (
                                        <p className="text-gray-300 text-sm mt-1">
                                            {selectedMedia.media.description}
                                        </p>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="flex gap-3 justify-center mt-3">
                                        <button
                                            onClick={() => handleLike(selectedMedia.media.id)}
                                            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                                        >
                                            <Heart
                                                className={`w-4 h-4 transition-colors ${likedItems.has(selectedMedia.media.id)
                                                    ? 'fill-rose-500 text-rose-500'
                                                    : 'text-white'
                                                    }`}
                                            />
                                            <span className="text-white text-sm">
                                                {likedItems.has(selectedMedia.media.id) ? 'Curtido' : 'Curtir'}
                                            </span>
                                        </button>

                                        {selectedMedia.media.button_url && selectedMedia.media.button_label && (
                                            <a
                                                href={selectedMedia.media.button_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-500 rounded-full text-white text-sm font-medium hover:shadow-lg transition-shadow"
                                            >
                                                {selectedMedia.media.button_label}
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Counter */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm">
                            {currentIndex + 1} / {flatMedia.length}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;