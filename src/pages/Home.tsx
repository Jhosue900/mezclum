import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, CalendarDays, ShoppingCart } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="bg-cream">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-green/10 to-light-green/10">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" 
             style={{ backgroundImage: 'url(https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg)' }}>
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-7xl font-bold text-dark-green mb-6">
            MÉZCLUM
            <span className="block text-2xl md:text-3xl font-normal text-light-green">Restaurante</span>
          </h1>
          <p className="text-xl md:text-2xl text-dark-green mb-8 max-w-3xl mx-auto leading-relaxed">
            Descubre una experiencia culinaria única con nuestros exquisitos platos de comidas rápidas y gastronomía de innovación.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="bg-dark-green text-cream px-8 py-4 rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Ver Menú
            </Link>
            <Link
              to="/reservations"
              className="bg-light-green text-dark-green px-8 py-4 rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Reservar Mesa
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl bg-cream hover:shadow-lg transition-shadow duration-300">
              <Clock className="h-12 w-12 text-light-green mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-dark-green mb-2">Horarios</h3>
              <div className="text-sm text-dark-green/80">
                <p>Lunes - Viernes</p>
                <p>Desde las 9:30 am</p>
                <p className="mt-2">Sábado - Domingo</p>
                <p>Desde las 8:30 am</p>
              </div>
            </div>

            <div className="text-center p-6 rounded-xl bg-cream hover:shadow-lg transition-shadow duration-300">
              <MapPin className="h-12 w-12 text-light-green mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-dark-green mb-2">Ubicación</h3>
              <p className="text-sm text-dark-green/80">
                Alto de las palmas, bajo la iglesia San Pío X
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-cream hover:shadow-lg transition-shadow duration-300">
              <CalendarDays className="h-12 w-12 text-light-green mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-dark-green mb-2">Reservas</h3>
              <p className="text-sm text-dark-green/80 mb-3">
                Reserva tu mesa para una experiencia única
              </p>
              <Link 
                to="/reservations" 
                className="text-dark-green font-medium hover:text-light-green transition-colors"
              >
                Reservar ahora →
              </Link>
            </div>

            <div className="text-center p-6 rounded-xl bg-cream hover:shadow-lg transition-shadow duration-300">
              <ShoppingCart className="h-12 w-12 text-light-green mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-dark-green mb-2">Pedidos</h3>
              <p className="text-sm text-dark-green/80 mb-3">
                Ordena tus platos favoritos para llevar
              </p>
              <Link 
                to="/order" 
                className="text-dark-green font-medium hover:text-light-green transition-colors"
              >
                Ordenar ahora →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16 bg-gradient-to-r from-light-green/10 to-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-dark-green mb-4">
              Experiencia Gastronómica Única
            </h2>
            <p className="text-lg text-dark-green/80 max-w-3xl mx-auto">
              Sumérgete en un mundo de sabores sofisticados y texturas deliciosas que transformarán tu idea de comer. 
              Cada bocado es una aventura gastronómica, creada con los mejores ingredientes y presentación con estilo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="h-48 bg-cover bg-center rounded-lg mb-4" 
                   style={{ backgroundImage: 'url(https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg)' }}>
              </div>
              <h3 className="text-xl font-semibold text-dark-green mb-2">Hamburguesas Gourmet</h3>
              <p className="text-dark-green/80">Hamburguesas artesanales with ingredientes premium</p>
            </div>

            <div className="text-center">
              <div className="h-48 bg-cover bg-center rounded-lg mb-4" 
                   style={{ backgroundImage: 'url(https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg)' }}>
              </div>
              <h3 className="text-xl font-semibold text-dark-green mb-2">Platos Tradicionales</h3>
              <p className="text-dark-green/80">Cazuelas y platos típicos con un toque moderno</p>
            </div>

            <div className="text-center">
              <div className="h-48 bg-cover bg-center rounded-lg mb-4" 
                   style={{ backgroundImage: 'url(https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg)' }}>
              </div>
              <h3 className="text-xl font-semibold text-dark-green mb-2">Bebidas Especiales</h3>
              <p className="text-dark-green/80">Cócteles y bebidas innovadoras únicas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-16 bg-dark-green text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Servicio de Eventos</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Celebra con nosotros y disfruta de experiencias únicas que harán tu día muy especial.
          </p>
          <Link
            to="/contact"
            className="bg-light-green text-dark-green px-8 py-4 rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Más Información
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;