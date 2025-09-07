import React from 'react';
import { MapPin, Clock, Phone, Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-green text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">MÉZCLUM</h3>
            <p className="text-sm opacity-90 mb-4">
              Descubre una experiencia culinaria única con nuestros exquisitos platos de comidas rápidas y gastronomía de innovación.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Información</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Alto de las palmas, bajo la iglesia San Pío X</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <div>
                  <div>Lunes - Viernes: Desde las 9:30 am</div>
                  <div>Sábado - Domingo: Desde las 8:30 am</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>Contacto: (57) 123 456 7890</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Síguenos</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-cream hover:text-light-green transition-colors duration-200"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-cream hover:text-light-green transition-colors duration-200"
              >
                <Facebook className="h-6 w-6" />
              </a>
            </div>
            <p className="text-sm opacity-90 mt-4">@mezclumpalmas</p>
          </div>
        </div>

        <div className="border-t border-light-green mt-8 pt-8 text-center text-sm opacity-90">
          <p>&copy; 2025 MÉZCLUM Restaurante. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;