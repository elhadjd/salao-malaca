// src/components/Contact.tsx
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, SendIcon, MessageCircle, Send } from 'lucide-react';
import type { ContactFormData } from '../types';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState<ContactFormData>({
        name: '',
        phone: '',
        service: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>): void => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
        e.preventDefault();
        const whatsappMessage = `Olá! Me chamo ${formData.name}. Tenho interesse em: ${formData.service}. ${formData.message ? `Mensagem: ${formData.message}` : ''}`;
        const whatsappUrl = `https://wa.me/244900000000?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section id="contato" className="py-12 sm:py-16 md:py-20 bg-white">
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
                                    <span className="text-sm sm:text-base">Luanda, Angola</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <Phone className="w-5 h-5 flex-shrink-0" />
                                    <span className="text-sm sm:text-base">+244 900 000 000</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <Mail className="w-5 h-5 flex-shrink-0" />
                                    <span className="text-sm sm:text-base">contato@malaca.ao</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <Clock className="w-5 h-5 flex-shrink-0" />
                                    <span className="text-sm sm:text-base">Segunda a Sábado: 9h às 19h</span>
                                </div>
                            </div>

                            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/20">
                                <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Siga-nos nas Redes</h4>
                                <div className="flex space-x-3 sm:space-x-4">
                                    <a href="#" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition transform hover:scale-110">
                                        <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                                    </a>
                                    <a href="#" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition transform hover:scale-110">
                                        <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                                    </a>
                                    <a href="#" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition transform hover:scale-110">
                                        <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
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
                    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-6 sm:p-8">
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Agende seu Horário</h3>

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
                                <label className="block text-gray-700 mb-2 text-sm sm:text-base">Telefone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all text-sm sm:text-base"
                                    placeholder="+244 900 000 000"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 mb-2 text-sm sm:text-base">Serviço de Interesse</label>
                                <select
                                    name="service"
                                    required
                                    value={formData.service}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all text-sm sm:text-base"
                                >
                                    <option value="">Selecione um serviço</option>
                                    <option value="Cabelo">Cabelo</option>
                                    <option value="Manicure/Pedicure">Manicure/Pedicure</option>
                                    <option value="Tranças">Tranças</option>
                                    <option value="Hidratação">Hidratação</option>
                                    <option value="Penteados">Penteados</option>
                                    <option value="Coloração">Coloração</option>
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
                                className="w-full bg-gradient-to-r from-rose-500 to-amber-500 text-white py-2.5 sm:py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base"
                            >
                                <Send className="w-4 h-4" />
                                <span>Agendar via WhatsApp</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;