// src/components/Hero.tsx
import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useSiteData } from '../contexts';
import { API_BASE_URL } from '../api/config';

const Hero: React.FC = () => {
    const scrollToServices = (): void => {
        const element = document.getElementById('serviços');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const { SiteData } = useSiteData()

    return (
        <section id="início" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                {
                    SiteData && SiteData?.banners && SiteData?.banners?.length > 0 ?
                        <img
                            src={`${API_BASE_URL}/${SiteData?.banners && SiteData?.banners[0].image}`}
                            alt="Beauty Salon Background"
                            className="w-full h-full object-cover"
                        /> : <img
                            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                            alt="Beauty Salon Background"
                            className="w-full h-full object-cover"
                        />
                }

                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
            </div>

            {/* Content */}
            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
                <div className="max-w-4xl mx-auto lg:mx-0">
                    <div className="flex justify-center lg:justify-start mb-4 sm:mb-6 animate-slide-up">
                        <div className="bg-rose-500/20 backdrop-blur-sm rounded-full px-3 py-1 sm:px-4 sm:py-2">
                            <span className="text-rose-200 text-sm sm:text-base font-medium">Desconecta do mundo, reconecta contigo</span>
                        </div>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 animate-slide-up">
                        A melhor experiência de{' '}
                        <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
                            bem-estar
                        </span>{' '}
                        é você
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0 animate-slide-up">
                        Descubra um espaço dedicado à sua beleza e bem-estar. Serviços premium com profissionalismo e carinho.
                    </p>

                    <button
                        onClick={scrollToServices}
                        className="bg-gradient-to-r from-rose-500 to-amber-500 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 text-sm sm:text-base"
                    >
                        Conheça Nossos Serviços
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
        </section>
    );
};

export default Hero;