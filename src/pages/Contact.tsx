import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Instagram, Facebook, Send, CheckCircle } from 'lucide-react';

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', form);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center py-8">
        <div className="max-w-md mx-auto text-center bg-white rounded-xl shadow-lg p-8">
          <CheckCircle className="h-16 w-16 text-light-green mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-dark-green mb-4">¡Mensaje Enviado!</h2>
          <p className="text-dark-green/80 mb-6">
            Hemos recibido tu mensaje y te responderemos pronto.
          </p>
          <p className="text-sm text-dark-green/60">
            Gracias por contactar con MÉZCLUM Restaurante.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-dark-green/10 to-light-green/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-dark-green mb-4">
              Contacto
            </h1>
            <p className="text-lg text-dark-green/80 max-w-3xl mx-auto">
              Estamos aquí para ayudarte. Contáctanos para reservas, eventos especiales o cualquier consulta.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-dark-green mb-6">
                Información de Contacto
              </h2>
              <p className="text-dark-green/80 mb-8">
                ¿Tienes alguna pregunta o quieres hacer una reserva? No dudes en contactarnos. 
                Estamos aquí para hacer de tu experiencia en MÉZCLUM algo memorable.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-light-green mt-1" />
                  <div>
                    <h3 className="font-semibold text-dark-green mb-1">Ubicación</h3>
                    <p className="text-dark-green/80">
                      Alto de las palmas, bajo la iglesia San Pío X<br />
                      Medellín, Antioquia
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-light-green mt-1" />
                  <div>
                    <h3 className="font-semibold text-dark-green mb-1">Horarios</h3>
                    <div className="text-dark-green/80 space-y-1">
                      <p>Lunes - Viernes: 9:30 AM - 10:00 PM</p>
                      <p>Sábado - Domingo: 8:30 AM - 10:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-light-green mt-1" />
                  <div>
                    <h3 className="font-semibold text-dark-green mb-1">Teléfono</h3>
                    <p className="text-dark-green/80">(57) 123 456 7890</p>
                    <p className="text-sm text-dark-green/60 mt-1">
                      Disponible para reservas y pedidos
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-light-green mt-1" />
                  <div>
                    <h3 className="font-semibold text-dark-green mb-1">Email</h3>
                    <p className="text-dark-green/80">info@mezclumpalmas.com</p>
                    <p className="text-dark-green/80">reservas@mezclumpalmas.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-dark-green mb-4">Síguenos en Redes Sociales</h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="flex items-center space-x-2 text-dark-green hover:text-light-green transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                  <span>@mezclumpalmas</span>
                </a>
                <a
                  href="#"
                  className="flex items-center space-x-2 text-dark-green hover:text-light-green transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                  <span>MÉZCLUM Restaurante</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-dark-green mb-6">Envíanos un Mensaje</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-dark-green mb-2">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-dark-green mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-dark-green mb-2">
                  Asunto *
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                >
                  <option value="">Selecciona un asunto</option>
                  <option value="reservation">Reserva de mesa</option>
                  <option value="event">Eventos especiales</option>
                  <option value="catering">Servicio de catering</option>
                  <option value="complaint">Quejas o sugerencias</option>
                  <option value="general">Consulta general</option>
                  <option value="other">Otro</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-dark-green mb-2">
                  Mensaje *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  value={form.message}
                  onChange={handleInputChange}
                  placeholder="Cuéntanos en qué podemos ayudarte..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-dark-green text-cream py-3 px-6 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
              >
                <Send className="h-4 w-4" />
                <span>Enviar Mensaje</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Events CTA Section */}
      <section className="py-16 bg-dark-green text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Servicio de Eventos</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Celebra con nosotros y disfruta de experiencias únicas que harán tu día muy especial. 
            Ofrecemos servicios personalizados para:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-light-green/10 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Cumpleaños</h3>
              <p className="text-sm text-cream/80">Celebraciones personalizadas</p>
            </div>
            <div className="bg-light-green/10 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Eventos Corporativos</h3>
              <p className="text-sm text-cream/80">Reuniones de empresa</p>
            </div>
            <div className="bg-light-green/10 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Cenas Familiares</h3>
              <p className="text-sm text-cream/80">Momentos especiales</p>
            </div>
            <div className="bg-light-green/10 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Catering</h3>
              <p className="text-sm text-cream/80">Servicio a domicilio</p>
            </div>
          </div>
          
          <p className="text-lg mb-4">
            ¡Comunícate con nuestro personal para obtener más información y cotizaciones personalizadas!
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;