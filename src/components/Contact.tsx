// src/components/Contact.tsx
import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Calendar, ExternalLink, ChevronDown, Scissors, Paintbrush, Sparkles, Heart, Shield, Brush, Users } from 'lucide-react';
import type { ContactFormData } from '../types';
import { siteService } from '../api/site-service';
import { apiKey } from '../api/config';
import { toast, ToastContainer } from 'react-toastify';
import { FaFacebook, FaWhatsapp } from 'react-icons/fa';
import { BsInstagram } from 'react-icons/bs';
import { useSiteData } from '../contexts';

// Interface para os departamentos
interface Department {
    name: string;
    link: string | null;
}

// Mapeamento de ícones por nome do departamento
const getDepartmentIcon = (name: string) => {
    const iconMap: { [key: string]: React.ElementType } = {
        'Cabelereiro': Scissors,
        'Manicure e Pedicure': Paintbrush,
        'Área Administrativa': Users,
        'Estética': Sparkles,
        'Segurança': Shield,
        'Área de Limpeza': Brush,
    };
    return iconMap[name] || Heart;
};

// Mapeamento de cores por nome do departamento
const getDepartmentColor = (name: string) => {
    const colorMap: { [key: string]: string } = {
        'Cabelereiro': 'from-rose-500 to-pink-500',
        'Manicure e Pedicure': 'from-amber-500 to-orange-500',
        'Área Administrativa': 'from-blue-500 to-cyan-500',
        'Estética': 'from-purple-500 to-pink-500',
        'Segurança': 'from-gray-500 to-slate-500',
        'Área de Limpeza': 'from-emerald-500 to-teal-500',
    };
    return colorMap[name] || 'from-rose-400 to-amber-400';
};

// Mapeamento de descrições
const getDepartmentDescription = (name: string) => {
    const descriptionMap: { [key: string]: string } = {
        'Cabelereiro': 'Cortes, penteados, coloração e tratamentos capilares',
        'Manicure e Pedicure': 'Unhas decoradas, gel, porcelana e cuidados especiais',
        'Área Administrativa': 'Agendamentos, atendimento e suporte ao cliente',
        'Estética': 'Tratamentos faciais, corporais e bem-estar',
        'Segurança': 'Proteção e segurança do estabelecimento',
        'Área de Limpeza': 'Higienização e manutenção do espaço',
    };
    return descriptionMap[name] || 'Serviços especializados de qualidade';
};

const Contact: React.FC = () => {
    const [formData, setFormData] = useState<ContactFormData>({
        name: '',
        phone: '',
        serviceType: '',
        email: '',
        message: ''
    });
    const { SiteData } = useSiteData()
    const [processing, setProcessing] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [departments, setDepartments] = useState<Department[]>([]);

    const initialFormData = {
        name: '',
        email: '',
        phone: '',
        message: '',
        serviceType: '',
        service: ''
    };

    // Array de departamentos simplificado
    const departmentsData: Department[] = [
        {
            "name": "Cabelereiro",
            "link": null
        },
        {
            "name": "Manicure e Pedicure",
            "link": null
        },
        {
            "name": "Estética",
            "link": null
        },
    ];

    useEffect(() => {
        setDepartments(departmentsData);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>): void => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            setProcessing(true)
            const response = await siteService.submitContact({ ...formData, key: apiKey })

            if (response?.message) {
                toast.success(response?.message)
                // Reinicializar o formulário após sucesso
                setFormData(initialFormData);
            }
        } catch (error) {
            console.error('Erro ao enviar mensagem:', error);
            toast.error('Erro ao enviar mensagem. Tente novamente.');
        } finally {
            setProcessing(false)
        }
    };

    // Função para abrir agendamento - você pode personalizar os URLs aqui
    const openBooking = (department: Department) => {
        // Personalize os URLs conforme necessário para cada departamento
        const bookingUrls: { [key: string]: string } = {
            'Cabelereiro': "https://admin.sisgesc.net/api/appointments/make?company_reference=eJwzNjAGAAEvAJc=&department_id=eJwzNDEGAAExAJk=",
            'Manicure e Pedicure': "https://admin.sisgesc.net/api/appointments/make?company_reference=eJwzNjAGAAEvAJc=&department_id=eJwzNDEBAAEyAJo=",
            'Estética': "https://admin.sisgesc.net/api/appointments/make?company_reference=eJwzNjAGAAEvAJc=&department_id=eJwzNDEDAAE0AJw=",
        };

        // Se o department tiver um link definido, usa ele, senão usa o mapeamento
        const url = department.link || bookingUrls[department.name] || "https://admin.sisgesc.net/api/appointments/make?company_reference=eJwzNjAGAAEvAJc=&department_id=eJwzNDEGAAExAJk=";

        if (url && url !== "SEU_LINK_AQUI_PARA_CABELEREIRO") {
            window.open(url, '_self', 'noopener,noreferrer');
        } else {
            toast.warning('Link de agendamento não configurado para este serviço');
        }

        setIsDropdownOpen(false);
    };


    return (
        <section id="contato" className="py-12 sm:py-16 md:py-20 bg-white">
            <ToastContainer />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
                        Entre em Contato
                    </h2>
                    <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
                        Agende seu horário e venha viver uma experiência única de beleza e bem-estar
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        <div className="bg-gradient-to-r from-rose-500 to-amber-500 rounded-2xl p-6 sm:p-8 text-white">
                            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Informações de Contato</h3>

                            <div className="space-y-3 sm:space-y-4">
                                <div className="flex items-center space-x-3">
                                    <MapPin className="w-5 h-5 flex-shrink-0" />
                                    <span className="text-sm sm:text-base">Mariano Machado, Huambo, Angola</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <Phone className="w-5 h-5 flex-shrink-0" />
                                    <span className="text-sm sm:text-base">+244 949496553</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <Mail className="w-5 h-5 flex-shrink-0" />
                                    <span className="text-sm sm:text-base">espacoesteticomalaca@gmail.com</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <Clock className="w-5 h-5 flex-shrink-0" />
                                    <span className="text-sm sm:text-base">Segunda a Sábado: 9h às 19h</span>
                                </div>
                            </div>

                            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/20">
                                <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Siga-nos nas Redes</h4>
                                <div className="flex space-x-3 sm:space-x-4">
                                    <a
                                        href="https://www.instagram.com/esteticamalaca/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition transform hover:scale-110"
                                    >
                                        <BsInstagram className="w-4 h-4 sm:w-5 sm:h-5" />
                                    </a>
                                    <a
                                        href="https://www.facebook.com/profile.php?id=61577797237010"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition transform hover:scale-110"
                                    >
                                        <FaFacebook className="w-4 h-4 sm:w-5 sm:h-5" />
                                    </a>
                                    <a
                                        href={`https://wa.me/${SiteData ? `244${SiteData?.whatsapp}` : '244949496553'}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition transform hover:scale-110"
                                    >
                                        <FaWhatsapp className="w-4 h-4 sm:w-5 sm:h-5" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 rounded-2xl p-6 sm:p-8">
                            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4">Horário de Funcionamento</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm sm:text-base">
                                    <span className="text-gray-600">Segunda - Sexta</span>
                                    <span className="font-semibold">9:00 - 19:00</span>
                                </div>
                                <div className="flex justify-between text-sm sm:text-base">
                                    <span className="text-gray-600">Sábado</span>
                                    <span className="font-semibold">9:00 - 18:00</span>
                                </div>
                                <div className="flex justify-between text-sm sm:text-base">
                                    <span className="text-gray-600">Domingo</span>
                                    <span className="font-semibold">Fechado</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="space-y-6">
                        {/* Botão de Agendamento com Dropdown - Versão Desktop */}
                        <div className="hidden lg:block relative">
                            <button
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-2xl font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 group"
                            >
                                <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                <span>Agendar Horário Online</span>
                                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Dropdown Menu */}
                            {isDropdownOpen && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl overflow-hidden z-50 animate-fade-in border border-gray-100">
                                    <div className="p-2">
                                        <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Escolha o departamento
                                        </div>
                                        {departments.map((dept, index) => {
                                            const IconComponent = getDepartmentIcon(dept.name);
                                            return (
                                                <button
                                                    key={index}
                                                    onClick={() => openBooking(dept)}
                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200 group"
                                                >
                                                    <div className={`bg-gradient-to-r ${getDepartmentColor(dept.name)} p-2 rounded-lg group-hover:scale-110 transition-transform`}>
                                                        <IconComponent className="w-4 h-4 text-white" />
                                                    </div>
                                                    <div className="flex-1 text-left">
                                                        <div className="font-semibold text-gray-800 text-sm">
                                                            {dept.name}
                                                        </div>
                                                        <div className="text-xs text-gray-500">
                                                            {getDepartmentDescription(dept.name)}
                                                        </div>
                                                    </div>
                                                    <ExternalLink className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Versão Mobile com Dropdown */}
                        <div className="lg:hidden relative">
                            <button
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
                            >
                                <Calendar className="w-4 h-4" />
                                <span>Agendar Online</span>
                                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Dropdown Menu Mobile */}
                            {isDropdownOpen && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl overflow-hidden z-50 animate-fade-in border border-gray-100 max-h-80 overflow-y-auto">
                                    <div className="p-2">
                                        {departments.map((dept, index) => {
                                            const IconComponent = getDepartmentIcon(dept.name);
                                            return (
                                                <button
                                                    key={index}
                                                    onClick={() => openBooking(dept)}
                                                    className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 transition-all duration-200 border-b border-gray-50 last:border-0"
                                                >
                                                    <div className={`bg-gradient-to-r ${getDepartmentColor(dept.name)} p-2 rounded-lg`}>
                                                        <IconComponent className="w-4 h-4 text-white" />
                                                    </div>
                                                    <div className="flex-1 text-left">
                                                        <div className="font-semibold text-gray-800 text-sm">
                                                            {dept.name}
                                                        </div>
                                                        <div className="text-xs text-gray-500 truncate">
                                                            {getDepartmentDescription(dept.name)}
                                                        </div>
                                                    </div>
                                                    <ExternalLink className="w-3 h-3 text-gray-400" />
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>

                        <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-6 sm:p-8">
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Ou preencha o formulário</h3>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-gray-700 mb-2 text-sm sm:text-base">Nome Completo</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all text-sm sm:text-base"
                                        placeholder="Seu nome"
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 mb-2 text-sm sm:text-base">E-mail</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all text-sm sm:text-base"
                                        placeholder="exemplo@email.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 mb-2 text-sm sm:text-base">Telefone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all text-sm sm:text-base"
                                        placeholder="+244 000000000"
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-700 mb-2 text-sm sm:text-base">Serviço de Interesse</label>
                                    <select
                                        name="serviceType"
                                        required
                                        value={formData.serviceType}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all text-sm sm:text-base"
                                    >
                                        <option value="">Selecione um serviço</option>
                                        {departments.map((dept, index) => (
                                            <option key={index} value={dept.name}>
                                                {dept.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-gray-700 mb-2 text-sm sm:text-base">Mensagem (Opcional)</label>
                                    <textarea
                                        name="message"
                                        rows={3}
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all text-sm sm:text-base resize-none"
                                        placeholder="Informações adicionais..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full bg-gradient-to-r from-rose-500 to-amber-500 text-white py-2.5 sm:py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Send className="w-4 h-4" />
                                    <span>{processing ? 'Enviando...' : 'Enviar contacto'}</span>
                                </button>

                                {/* Fechar dropdown ao clicar fora */}
                                {isDropdownOpen && (
                                    <div
                                        className="fixed inset-0 z-40"
                                        onClick={() => setIsDropdownOpen(false)}
                                    />
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Contact;
