// src/components/Services.tsx
import React from 'react';
import { Scissors, Sparkles, Heart, Crown, Paintbrush, Wind } from 'lucide-react';

interface Service {
    icon: React.ElementType;
    title: string;
    description: string;
    color: string;
}

const Services: React.FC = () => {
    const services: Service[] = [
        {
            icon: Scissors,
            title: 'Cabelos',
            description: 'Cortes, penteados, coloração e tratamentos capilares',
            color: 'from-rose-500 to-pink-500'
        },
        {
            icon: Paintbrush,
            title: 'Manicure & Pedicure',
            description: 'Unhas decoradas, gel, porcelana e cuidados especiais',
            color: 'from-amber-500 to-orange-500'
        },
        {
            icon: Wind,
            title: 'Hidratação',
            description: 'Cronograma capilar completo com nutrição e reconstrução',
            color: 'from-emerald-500 to-teal-500'
        },
        {
            icon: Sparkles,
            title: 'Penteados',
            description: 'Penteados de gala, noiva, madrinha e ocasiões especiais',
            color: 'from-purple-500 to-pink-500'
        },
        {
            icon: Crown,
            title: 'Tranças',
            description: 'Tranças finas, médias, grossas, americanas e infantis',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            icon: Heart,
            title: 'Bem-Estar',
            description: 'Experiência completa de relaxamento e autocuidado',
            color: 'from-rose-400 to-amber-400'
        }
    ];

    return (
        <section id="serviços" className="py-12 sm:py-16 md:py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
                        Nossos Serviços
                    </h2>
                    <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-4">
                        Oferecemos uma experiência completa de beleza e bem-estar com profissionais qualificados e produtos de alta qualidade
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {services.map((service, index) => {
                        const IconComponent = service.icon;
                        return (
                            <div
                                key={index}
                                className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                            >
                                <div className={`bg-gradient-to-r ${service.color} w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
                                <p className="text-gray-600 text-sm sm:text-base">{service.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Services;