import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  category: string;
}

const Menu: React.FC = () => {
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const menuItems: MenuItem[] = [
    // Bebidas
    { id: '1', name: 'Sodas saborizadas', description: 'Lyche, cereza, maracuyá y frutos rojos', price: 13300, category: 'bebidas' },
    { id: '2', name: 'Jugos naturales en agua', price: 8000, category: 'bebidas' },
    { id: '3', name: 'Jugos naturales en leche', price: 9200, category: 'bebidas' },
    { id: '4', name: 'Limonada natural', price: 9300, category: 'bebidas' },
    { id: '5', name: 'Limonada de hierbabuena', price: 10800, category: 'bebidas' },
    { id: '6', name: 'Limonada de coco', price: 10800, category: 'bebidas' },
    { id: '7', name: 'Limonada cerezada', price: 10800, category: 'bebidas' },
    { id: '8', name: 'Milk Shake', description: 'Batido especial a base de helado, leche, brownie y vainilla con galletas', price: 13500, category: 'bebidas' },
    
    // Bebidas Calientes
    { id: '9', name: 'Aromáticas', price: 2000, category: 'calientes' },
    { id: '10', name: 'Latte', price: 4950, category: 'calientes' },
    { id: '11', name: 'Capuchino vainilla', price: 5950, category: 'calientes' },
    { id: '12', name: 'Capuchino tradicional', price: 4900, category: 'calientes' },
    { id: '13', name: 'Chocolate con leche', price: 2200, category: 'calientes' },
    { id: '14', name: 'Tinto tradicional', price: 2000, category: 'calientes' },
    { id: '15', name: 'Canelazo tradicional', description: 'Agua panela con licor de Ron y aromatizado con astillas de canela', price: 8000, category: 'calientes' },
    
    // Vinos e Innovaciones
    { id: '16', name: 'Sprite de frutas', price: 14500, category: 'vinos' },
    { id: '17', name: 'Mojito de vino tinto', price: 17500, category: 'vinos' },
    { id: '18', name: 'Margarita Rose', price: 16500, category: 'vinos' },
    { id: '19', name: 'Copa de sangria', price: 16500, category: 'vinos' },
    { id: '20', name: 'Copa de vino tinto', price: 14500, category: 'vinos' },
    { id: '21', name: 'Cervezas nacionales', price: 5000, category: 'vinos' },
    { id: '22', name: 'Cervezas importadas', price: 10500, category: 'vinos' },
    
    // Postres y Antojos
    { id: '23', name: 'Pan de queso', price: 8000, category: 'postres' },
    { id: '24', name: 'Oblea con arequipe especial', price: 10500, category: 'postres' },
    { id: '25', name: 'Oblea con arequipe sencilla', price: 3000, category: 'postres' },
    { id: '26', name: 'Brownie con helado', price: 6900, category: 'postres' },
    { id: '27', name: 'Bola de helado', price: 4950, category: 'postres' },
    { id: '28', name: 'Pastel de queso crema', price: 6400, category: 'postres' },
    { id: '29', name: 'Torta de chocolate', price: 8500, category: 'postres' },
    
    // Entradas para Picar
    { id: '30', name: 'Papas criollas Mézclum', description: 'Salchicha, desmechada de pernil ahumado, salsa de queso, pico de gallo, guacamole, queso fundido y popurrí de salsas únicas', price: 23300, category: 'entradas' },
    { id: '31', name: 'Papas Boom', description: 'Papas fritas sabor, queso, tocineta crocante, maduros, guacamole, sour salchicha y popurrí de salsas únicas', price: 25300, category: 'entradas' },
    { id: '32', name: 'Madurito Montecristo', description: 'Pisado de maduro coronado con desmechada de cerdo ahumado, refrito, guacamole, pico de gallo y salsa de queso', price: 22300, category: 'entradas' },
    { id: '33', name: 'Maicitos del Ángel', description: 'Salteados en mantequilla, salsa de queso, tocineta crocante, queso fundido y un toque especial de albahaca', price: 20800, category: 'entradas' },
    { id: '34', name: 'Patacones con ropa vieja ahumada', price: 21000, category: 'entradas' },
    { id: '35', name: 'Empanadas de iglesia', description: 'Porción de empanadas x 5', price: 8250, category: 'entradas' },
    
    // Desayunos
    { id: '36', name: 'Cazuela vegetariana', description: 'Maduro, maíz tierno, pico de gallo, aguacate y ripio', price: 19000, category: 'desayunos' },
    { id: '37', name: 'Cazuela tradicional Mézclum', description: 'Chorizo, chicharrón, maduro, aguacate, ripio y pico de gallo', price: 34500, category: 'desayunos' },
    { id: '38', name: 'Calentado con proteína', description: 'Carne desmechada, pollo, cerdo, chicharrón, chorizo y bebida a elección', price: 21000, category: 'desayunos' },
    { id: '39', name: 'Calentado con huevo', description: 'Huevos al gusto con arepa, quesito, salchicha, tocineta o maíz tierno', price: 13800, category: 'desayunos' },
    
    // Almuerzos
    { id: '40', name: 'Ejecutivo con frijoles', description: 'Fuerte, guarnición, arroz, ensalada y bebida', price: 21000, category: 'almuerzos' },
    { id: '41', name: 'Ejecutivo con crema o potaje', description: 'Fuerte, guarnición, arroz, ensalada y bebida', price: 20000, category: 'almuerzos' },
    { id: '42', name: 'Bowl de pollo a la Teriyaki', description: 'Lechuga crespa, maíz tierno, maduro picado, arroz, pan baguette, pollo marinado', price: 23300, category: 'almuerzos' },
    { id: '43', name: 'Bowl de aguacate', description: 'Con maíz tierno, pernil y nachos ensalzados', price: 24300, category: 'almuerzos' },
    
    // Asados
    { id: '44', name: 'Brocheta de costilla ahumada', description: 'Arepa queso, papas y ensalada Golf', price: 22800, category: 'asados' },
    { id: '45', name: 'Chuzo de pollo', description: 'Pechuga, arepa queso, papas y ensalada Golf', price: 26500, category: 'asados' },
    { id: '46', name: 'Brocheta de chicharrón', description: 'Arepa queso, papas y ensalada Golf', price: 25900, category: 'asados' },
    { id: '47', name: 'Chori Chuzo', description: 'Arepa queso, papas y ensalada', price: 22000, category: 'asados' },
    { id: '48', name: 'Asado trifásico', description: '460g de chuleta de cerdo, pollo, res, piña asada, arepa y papa', price: 35900, category: 'asados' },
    
    // Hot Dogs
    { id: '49', name: 'Dog clásico de la casa', description: 'Salchicha americana, tocineta crocante, cebolla con caramelo, queso, salsa de ajo', price: 18900, category: 'hotdogs' },
    { id: '50', name: 'Perro suelto', description: 'Sin salchicha, con tocineta, queso y carne de hamburguesa parrillada picada', price: 26900, category: 'hotdogs' },
    
    // Hamburguesas
    { id: '51', name: 'Hamburguesa Mézclum', description: 'Doble carne parrillada, ensalada Golf, doble queso, tomate, tocineta crocante', price: 39900, category: 'hamburguesas' },
    { id: '52', name: 'Hamburguesa clásica de la casa', description: 'Carne parrillada, lechuga, tomate, queso Filadelfia y tocineta crocante', price: 28200, category: 'hamburguesas' },
    { id: '53', name: 'Hamburguesa de chorizo antioqueño', description: 'Carne jugosa de chorizo antioqueño, lechuga fresca, cebolla caramelizada', price: 28200, category: 'hamburguesas' },
    { id: '54', name: 'Hamburguesa Filet Mignon', description: '150g de Carne de res, con salsa filet mignon de champiñones y tocineta', price: 29300, category: 'hamburguesas' },
    { id: '55', name: 'Hamburguesa tropical', description: 'Pollo crispy, rodaja de piña, salsa texana, lechuga fresca', price: 29300, category: 'hamburguesas' },
    { id: '56', name: 'Hamburguesa Pork', description: 'Carne desmechada de cerdo ahumada con salsa de miel y bbq', price: 29300, category: 'hamburguesas' },
    { id: '57', name: 'Hamburwrap', description: 'Carne parrillada, lechuga, tomate, pepinillo, tocineta crocante, envuelta en tortilla', price: 28200, category: 'hamburguesas' },
    
    // Menú Infantil
    { id: '58', name: 'Papas Boom Junior', description: 'Papas a la francesa, salchicha, nuggets y queso', price: 19500, category: 'infantil' },
    { id: '59', name: 'Nuggets', description: 'Con papas a la francesa', price: 17500, category: 'infantil' },
  ];

  const categories = [
    { id: 'all', name: 'Todos los platos' },
    { id: 'bebidas', name: 'Bebidas Frías' },
    { id: 'calientes', name: 'Bebidas Calientes' },
    { id: 'vinos', name: 'Vinos e Innovaciones' },
    { id: 'postres', name: 'Postres y Antojos' },
    { id: 'entradas', name: 'Entradas para Picar' },
    { id: 'desayunos', name: 'Desayunos y Cazuelas' },
    { id: 'almuerzos', name: 'Almuerzos' },
    { id: 'asados', name: 'Asados' },
    { id: 'hotdogs', name: 'Hot Dogs' },
    { id: 'hamburguesas', name: 'Hamburguesas' },
    { id: 'infantil', name: 'Menú Infantil' },
  ];

  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const formatPrice = (price: number) => {
    return price.toLocaleString('es-CO');
  };

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      category: item.category
    });
  };

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-green mb-4">
            Nuestro Menú
          </h1>
          <p className="text-lg text-dark-green/80 max-w-3xl mx-auto">
            Descubre una experiencia culinaria única con nuestros exquisitos platos de comidas rápidas y gastronomía de innovación. 
            Cada bocado es una aventura gastronómica, creada con los mejores ingredientes y presentación con estilo.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-dark-green text-cream shadow-lg'
                    : 'bg-white text-dark-green hover:bg-light-green hover:text-dark-green'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-102 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-dark-green line-clamp-2">
                    {item.name}
                  </h3>
                  <span className="text-xl font-bold text-light-green ml-4">
                    ${formatPrice(item.price)}
                  </span>
                </div>
                
                {item.description && (
                  <p className="text-dark-green/70 text-sm mb-4 line-clamp-3">
                    {item.description}
                  </p>
                )}
                
                <div className="flex justify-between items-center">
                  <span className="text-xs bg-light-green/20 text-dark-green px-2 py-1 rounded-full">
                    {categories.find(c => c.id === item.category)?.name}
                  </span>
                  
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="bg-dark-green text-cream p-2 rounded-full hover:bg-opacity-90 transition-all duration-200 transform hover:scale-110 shadow-md"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-dark-green/60 text-lg">
              No se encontraron elementos en esta categoría.
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16 p-8 bg-dark-green rounded-xl text-cream">
          <h2 className="text-2xl font-bold mb-4">¿Listo para ordenar?</h2>
          <p className="mb-6">Revisa tu carrito y completa tu pedido</p>
          <a
            href="/order"
            className="bg-light-green text-dark-green px-8 py-3 rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
          >
            Ver Carrito y Ordenar
          </a>
        </div>
      </div>
    </div>
  );
};

export default Menu;