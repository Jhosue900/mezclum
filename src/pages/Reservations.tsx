import React, { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';

interface ReservationForm {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests: string;
}

const Reservations: React.FC = () => {
  const [form, setForm] = useState<ReservationForm>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const timeSlots = [
    '9:30', '10:00', '10:30', '11:00', '11:30', '12:00',
    '12:30', '13:00', '13:30', '14:00', '14:30', '15:00',
    '15:30', '16:00', '16:30', '17:00', '17:30', '18:00',
    '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reservation submitted:', form);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setForm({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: 2,
        specialRequests: ''
      });
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center py-8">
        <div className="max-w-md mx-auto text-center bg-white rounded-xl shadow-lg p-8">
          <CheckCircle className="h-16 w-16 text-light-green mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-dark-green mb-4">¡Reserva Confirmada!</h2>
          <p className="text-dark-green/80 mb-6">
            Hemos recibido tu reserva para {form.guests} persona{form.guests !== 1 ? 's' : ''} el {form.date} a las {form.time}.
          </p>
          <p className="text-sm text-dark-green/60">
            Te contactaremos pronto para confirmar los detalles.
          </p>
        </div>
      </div>
    );
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-green mb-4">
            Reservar Mesa
          </h1>
          <p className="text-lg text-dark-green/80 max-w-3xl mx-auto">
            Asegura tu lugar en MÉZCLUM y disfruta de una experiencia gastronómica única. 
            Reserva tu mesa y déjanos crear momentos especiales para ti.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Reservation Form */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-dark-green mb-6">Detalles de la Reserva</h2>
            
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
                <label htmlFor="phone" className="block text-sm font-medium text-dark-green mb-2">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-dark-green mb-2">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Fecha *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    min={today}
                    value={form.date}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-dark-green mb-2">
                    <Clock className="inline h-4 w-4 mr-1" />
                    Hora *
                  </label>
                  <select
                    id="time"
                    name="time"
                    required
                    value={form.time}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                  >
                    <option value="">Selecciona una hora</option>
                    {timeSlots.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="guests" className="block text-sm font-medium text-dark-green mb-2">
                  <Users className="inline h-4 w-4 mr-1" />
                  Número de personas *
                </label>
                <select
                  id="guests"
                  name="guests"
                  required
                  value={form.guests}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                >
                  {[1,2,3,4,5,6,7,8,9,10,11,12].map(num => (
                    <option key={num} value={num}>{num} persona{num !== 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="specialRequests" className="block text-sm font-medium text-dark-green mb-2">
                  Solicitudes especiales (opcional)
                </label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  rows={4}
                  value={form.specialRequests}
                  onChange={handleInputChange}
                  placeholder="Alergias alimentarias, ocasión especial, etc."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-dark-green text-cream py-3 px-6 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Confirmar Reserva
              </button>
            </form>
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            {/* Hours */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-dark-green mb-4 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-light-green" />
                Horarios de Atención
              </h3>
              <div className="space-y-2 text-dark-green/80">
                <div className="flex justify-between">
                  <span>Lunes - Viernes:</span>
                  <span>9:30 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábados - Domingos:</span>
                  <span>8:30 AM - 10:00 PM</span>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-dark-green mb-4">
                Ubicación
              </h3>
              <p className="text-dark-green/80 mb-4">
                Alto de las palmas, bajo la iglesia San Pío X
              </p>
              <div className="h-32 bg-light-green/20 rounded-lg flex items-center justify-center">
                <span className="text-dark-green/60">Mapa disponible pronto</span>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-light-green/10 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-dark-green mb-3">
                ¿Necesitas ayuda?
              </h3>
              <p className="text-dark-green/80 text-sm mb-3">
                Para grupos grandes o eventos especiales, contáctanos directamente:
              </p>
              <div className="space-y-1 text-sm text-dark-green">
                <p>📞 (57) 123 456 7890</p>
                <p>📧 reservas@mezclumpalmas.com</p>
                <p>📱 @mezclumpalmas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservations;