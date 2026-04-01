// src/components/Gallery.tsx
import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '../data/servicesData';

type Category = 'all' | 'hair' | 'nails' | 'braids' | 'makeup';

const Gallery: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<Category>('all');
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const categories: { value: Category; label: string }[] = [
        { value: 'all', label: 'Todos' },
        { value: 'hair', label: 'Cabelo' },
        { value: 'nails', label: 'Unhas' },
        { value: 'braids', label: 'Tranças' },
        { value: 'makeup', label: 'Maquiagem' }
    ];

    const filteredImages = selectedCategory === 'all'
        ? galleryImages
        : galleryImages.filter(img => img.category === selectedCategory);

    const currentIndex = selectedImage !== null ? filteredImages.findIndex(img => img.id === selectedImage) : -1;

    const nextImage = (): void => {
        if (currentIndex < filteredImages.length - 1) {
            setSelectedImage(filteredImages[currentIndex + 1].id);
        }
    };

    const prevImage = (): void => {
        if (currentIndex > 0) {
            setSelectedImage(filteredImages[currentIndex - 1].id);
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
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
                    {categories.map(cat => (
                        <button
                            key={cat.value}
                            onClick={() => setSelectedCategory(cat.value)}
                            className={`px-4 sm:px-6 py-2 rounded-full text-sm sm:text-base font-medium transition-all ${selectedCategory === cat.value
                                    ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-lg'
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                    {filteredImages.map((image) => (
                        <div
                            key={image.id}
                            onClick={() => setSelectedImage(image.id)}
                            className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-300"
                        >
                            <img
                                src={image.src}
                                alt={image.title}
                                className="w-full h-56 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="absolute bottom-0 left-0 right-0 p-4">
                                    <h3 className="text-white font-semibold text-base sm:text-lg">{image.title}</h3>
                                    <p className="text-gray-200 text-xs sm:text-sm">{image.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Lightbox Modal */}
                {selectedImage !== null && (
                    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-fade-in">
                        <button
                            onClick={() => setSelectedImage(null)}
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
                            <img
                                src={filteredImages[currentIndex].src}
                                alt={filteredImages[currentIndex].title}
                                className="max-w-full max-h-[80vh] object-contain rounded-lg"
                            />
                            <div className="text-center mt-4">
                                <h3 className="text-white text-lg sm:text-xl font-semibold">{filteredImages[currentIndex].title}</h3>
                                <p className="text-gray-300 text-sm sm:text-base">{filteredImages[currentIndex].description}</p>
                            </div>
                        </div>

                        <button
                            onClick={nextImage}
                            disabled={currentIndex === filteredImages.length - 1}
                            className={`absolute right-4 text-white hover:text-gray-300 transition-colors ${currentIndex === filteredImages.length - 1 ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                        >
                            <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10" />
                        </button>

                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm">
                            {currentIndex + 1} / {filteredImages.length}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;