import React from 'react';
import { Heart, Award, Users, Utensils } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-br from-dark-green/10 to-light-green/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-dark-green mb-4">
              Nosotros
            </h1>
            <p className="text-lg text-dark-green/80 max-w-3xl mx-auto">
              Conoce la historia detrás de MÉZCLUM y nuestra pasión por crear experiencias gastronómicas únicas
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-dark-green mb-6">Nuestra Historia</h2>
              <div className="space-y-4 text-dark-green/80">
                <p>
                  MÉZCLUM nació de la pasión por fusionar los sabores tradicionales colombianos con técnicas culinarias innovadoras. 
                  Ubicados en el corazón de Alto de las Palmas, hemos estado sirviendo a nuestra comunidad con dedicación y amor por la gastronomía.
                </p>
                <p>
                  Nuestro nombre "MÉZCLUM" refleja nuestra filosofía: mezclar lo mejor de la tradición con la innovación, 
                  creando platos que no solo alimentan el cuerpo, sino que también nutren el alma.
                </p>
                <p>
                  Cada receta ha sido cuidadosamente desarrollada para ofrecer una experiencia culinaria que transforme tu idea de comer. 
                  Utilizamos ingredientes frescos de la región y técnicas que respetan tanto la tradición como la creatividad moderna.
                </p>
              </div>
            </div>
            <div className="h-96 bg-cover bg-center rounded-xl shadow-lg" 
                 style={{ backgroundImage: 'url(https://images.pexels.com/photos/3184188/pexels-photo-3184188.jpeg)' }}>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark-green mb-4">Nuestros Valores</h2>
            <p className="text-lg text-dark-green/80 max-w-3xl mx-auto">
              Los principios que guían cada decisión que tomamos en MÉZCLUM
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <Heart className="h-12 w-12 text-light-green mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark-green mb-3">Pasión</h3>
              <p className="text-dark-green/70 text-sm">
                Cada plato es preparado con amor y dedicación, reflejando nuestra pasión por la gastronomía.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <Award className="h-12 w-12 text-light-green mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark-green mb-3">Calidad</h3>
              <p className="text-dark-green/70 text-sm">
                Utilizamos únicamente los mejores ingredientes y mantenemos los más altos estándares de calidad.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <Users className="h-12 w-12 text-light-green mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark-green mb-3">Comunidad</h3>
              <p className="text-dark-green/70 text-sm">
                Somos parte integral de Alto de las Palmas y nos enorgullece servir a nuestra comunidad.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <Utensils className="h-12 w-12 text-light-green mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark-green mb-3">Innovación</h3>
              <p className="text-dark-green/70 text-sm">
                Constantemente exploramos nuevos sabores y técnicas para sorprender a nuestros clientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark-green mb-4">Nuestro Equipo</h2>
            <p className="text-lg text-dark-green/80">
              El corazón de MÉZCLUM son las personas apasionadas que hacen posible cada experiencia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="h-48 w-48 bg-cover bg-center rounded-full mx-auto mb-4 shadow-lg" 
                   style={{ backgroundImage: 'url(https://images.pexels.com/photos/1194420/pexels-photo-1194420.jpeg)' }}>
              </div>
              <h3 className="text-xl font-semibold text-dark-green mb-2">Chef Principal</h3>
              <p className="text-dark-green/70">
                Con más de 15 años de experiencia, lidera la cocina con creatividad y precisión.
              </p>
            </div>

            <div className="text-center">
              <div className="h-48 w-48 bg-cover bg-center rounded-full mx-auto mb-4 shadow-lg" 
                   style={{ backgroundImage: 'url(https://images.pexels.com/photos/1699159/pexels-photo-1699159.jpeg)' }}>
              </div>
              <h3 className="text-xl font-semibold text-dark-green mb-2">Gerente de Servicio</h3>
              <p className="text-dark-green/70">
                Se asegura de que cada cliente tenga una experiencia excepcional en MÉZCLUM.
              </p>
            </div>

            <div className="text-center">
              <div className="h-48 w-48 bg-cover bg-center rounded-full mx-auto mb-4 shadow-lg" 
                   style={{ backgroundImage: 'url(https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg)' }}>
              </div>
              <h3 className="text-xl font-semibold text-dark-green mb-2">Sommelier</h3>
              <p className="text-dark-green/70">
                Experto en maridajes y creador de nuestras innovadoras bebidas especiales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 bg-dark-green text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Nuestra Filosofía Culinaria</h2>
          <p className="text-xl mb-8 max-w-4xl mx-auto leading-relaxed">
            "Sumérgete en un mundo de sabores sofisticados y texturas deliciosas que transformarán tu idea de comer. 
            Cada bocado es una aventura gastronómica, creada con los mejores ingredientes y presentación con estilo."
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold mb-3">Ingredientes Frescos</h3>
              <p className="text-cream/80">
                Seleccionamos cuidadosamente cada ingrediente para garantizar frescura y calidad excepcional.
              </p>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-3">Presentación Artística</h3>
              <p className="text-cream/80">
                Cada plato es una obra de arte visual que complementa la experiencia gastronómica.
              </p>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-3">Innovación Constante</h3>
              <p className="text-cream/80">
                Experimentamos con nuevas técnicas y combinaciones para sorprender constantemente.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;