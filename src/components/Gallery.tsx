// src/components/Gallery.tsx
import React, { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '../data/servicesData';
import { siteService } from '../api/site-service';
import { normalizeMediaGroups } from '../api/site-content';
import type { MediaGroup } from '../types';

const fallbackMediaGroups: MediaGroup[] = [
    {
        id: 'local-gallery',
        title: 'Trabalhos em destaque',
        description: 'Conheça alguns dos nossos trabalhos e inspire-se para sua próxima visita',
        media: galleryImages.map((image) => ({
            id: String(image.id),
            title: image.title,
            description: image.description,
            url: image.src,
            type: 'image',
        })),
    },
];

const entryKey = (groupId: string, mediaId: string, mediaIndex: number): string =>
    `${groupId}-${mediaId}-${mediaIndex}`;

const Gallery: React.FC = () => {
    const [mediaGroups, setMediaGroups] = useState<MediaGroup[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedMediaKey, setSelectedMediaKey] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const loadMediaGroups = async (): Promise<void> => {
            try {
                setIsLoading(true);
                setError(null);

                const response = await siteService.getMediaGroups();

                if (!isMounted) {
                    return;
                }

                if (!response.success) {
                    throw new Error(response.message || 'Erro ao carregar mídias.');
                }

                setMediaGroups(normalizeMediaGroups(response.data));
            } catch (err) {
                if (!isMounted) {
                    return;
                }

                console.error('Erro ao carregar mídias:', err);
                setMediaGroups(fallbackMediaGroups);
                setError('Não foi possível carregar as mídias da API. A mostrar dados locais temporariamente.');
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadMediaGroups();

        return () => {
            isMounted = false;
        };
    }, []);

    const flatMedia = useMemo(
        () =>
            mediaGroups.flatMap((group, groupIndex) =>
                group.media.map((media, mediaIndex) => ({
                    group,
                    media,
                    key: entryKey(group.id, media.id, groupIndex + mediaIndex),
                })),
            ),
        [mediaGroups],
    );

    const currentIndex = selectedMediaKey !== null
        ? flatMedia.findIndex((entry) => entry.key === selectedMediaKey)
        : -1;
    const currentEntry = currentIndex >= 0 ? flatMedia[currentIndex] : null;

    const nextImage = (): void => {
        if (currentIndex >= 0 && currentIndex < flatMedia.length - 1) {
            setSelectedMediaKey(flatMedia[currentIndex + 1].key);
        }
    };

    const prevImage = (): void => {
        if (currentIndex > 0) {
            setSelectedMediaKey(flatMedia[currentIndex - 1].key);
        }
    };

    return (
        <section id="galeria" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-50 to-rose-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
                        Nossa Galeria
                    </h2>
                    <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
                        Conheça alguns dos nossos trabalhos e inspire-se para sua próxima visita
                    </p>
                    {error && (
                        <p className="text-amber-600 text-xs sm:text-sm mt-3">
                            {error}
                        </p>
                    )}
                </div>

                {isLoading ? (
                    <div className="text-center text-gray-600">A carregar mídias...</div>
                ) : mediaGroups.length > 0 ? (
                    <div className="space-y-10 sm:space-y-12">
                        {mediaGroups.map((group, groupIndex) => (
                            <div key={group.id}>
                                <div className="mb-4 sm:mb-6">
                                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-800">{group.title}</h3>
                                    {group.description && (
                                        <p className="text-gray-600 text-sm sm:text-base mt-2">{group.description}</p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                                    {group.media.map((media, mediaIndex) => {
                                        const key = entryKey(group.id, media.id, groupIndex + mediaIndex);

                                        return (
                                            <button
                                                type="button"
                                                key={key}
                                                onClick={() => setSelectedMediaKey(key)}
                                                className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-300 text-left"
                                            >
                                                {media.type === 'video' ? (
                                                    <video
                                                        src={media.url}
                                                        poster={media.thumbnailUrl}
                                                        className="w-full h-56 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                                                        muted
                                                        playsInline
                                                        preload="metadata"
                                                    />
                                                ) : (
                                                    <img
                                                        src={media.url}
                                                        alt={media.title}
                                                        className="w-full h-56 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                                                    />
                                                )}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    <div className="absolute bottom-0 left-0 right-0 p-4">
                                                        <h4 className="text-white font-semibold text-base sm:text-lg">{media.title}</h4>
                                                        {media.description && (
                                                            <p className="text-gray-200 text-xs sm:text-sm">{media.description}</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-600">Nenhuma mídia disponível no momento.</div>
                )}

                {/* Lightbox Modal */}
                {selectedMediaKey !== null && currentEntry && (
                    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fade-in">
                        <button
                            onClick={() => setSelectedMediaKey(null)}
                            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
                        >
                            <X className="w-6 h-6 sm:w-8 sm:h-8" />
                        </button>

                        <button
                            onClick={prevImage}
                            disabled={currentIndex === 0}
                            className={`absolute left-4 text-white hover:text-gray-300 transition-colors ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                        >
                            <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10" />
                        </button>

                        <div className="max-w-4xl max-h-[90vh]">
                            {currentEntry.media.type === 'video' ? (
                                <video
                                    src={currentEntry.media.url}
                                    poster={currentEntry.media.thumbnailUrl}
                                    className="max-w-full max-h-[80vh] object-contain rounded-lg"
                                    controls
                                    autoPlay
                                />
                            ) : (
                                <img
                                    src={currentEntry.media.url}
                                    alt={currentEntry.media.title}
                                    className="max-w-full max-h-[80vh] object-contain rounded-lg"
                                />
                            )}
                            <div className="text-center mt-4">
                                <h3 className="text-white text-lg sm:text-xl font-semibold">{currentEntry.media.title}</h3>
                                {currentEntry.media.description && (
                                    <p className="text-gray-300 text-sm sm:text-base">{currentEntry.media.description}</p>
                                )}
                            </div>
                        </div>

                        <button
                            onClick={nextImage}
                            disabled={currentIndex === flatMedia.length - 1}
                            className={`absolute right-4 text-white hover:text-gray-300 transition-colors ${currentIndex === flatMedia.length - 1 ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                        >
                            <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10" />
                        </button>

                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm">
                            {currentIndex + 1} / {flatMedia.length}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;