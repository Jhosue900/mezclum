import React, { useState } from 'react';
import { Minus, Plus, Trash2, ShoppingBag, CheckCircle } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface OrderForm {
  name: string;
  phone: string;
  address: string;
  notes: string;
  deliveryType: 'pickup' | 'delivery';
}

const Order: React.FC = () => {
  const { items, updateQuantity, removeItem, total, clearCart } = useCart();
  const [form, setForm] = useState<OrderForm>({
    name: '',
    phone: '',
    address: '',
    notes: '',
    deliveryType: 'pickup'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleDeliveryTypeChange = (type: 'pickup' | 'delivery') => {
    setForm(prev => ({ ...prev, deliveryType: type }));
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('es-CO');
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    console.log('Order submitted:', { items, form, total });
    setSubmitted(true);
    clearCart();
    
    setTimeout(() => {
      setSubmitted(false);
      setForm({
        name: '',
        phone: '',
        address: '',
        notes: '',
        deliveryType: 'pickup'
      });
    }, 5000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center py-8">
        <div className="max-w-md mx-auto text-center bg-white rounded-xl shadow-lg p-8">
          <CheckCircle className="h-16 w-16 text-light-green mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-dark-green mb-4">¡Pedido Confirmado!</h2>
          <p className="text-dark-green/80 mb-6">
            Hemos recibido tu pedido por un total de ${formatPrice(total)}.
          </p>
          <p className="text-sm text-dark-green/60 mb-4">
            Te contactaremos pronto para confirmar los detalles y el tiempo de preparación.
          </p>
          <div className="bg-light-green/10 p-4 rounded-lg">
            <p className="text-sm text-dark-green">
              Tiempo estimado: 20-30 minutos
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-green mb-4">
            Tu Pedido
          </h1>
          <p className="text-lg text-dark-green/80">
            Revisa tu carrito y completa tu pedido
          </p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="h-16 w-16 text-dark-green/40 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-dark-green mb-4">Tu carrito está vacío</h2>
            <p className="text-dark-green/60 mb-6">
              Agrega algunos deliciosos platos de nuestro menú
            </p>
            <a
              href="/menu"
              className="bg-dark-green text-cream px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 inline-block"
            >
              Ver Menú
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-dark-green mb-6">
                  Artículos ({items.reduce((sum, item) => sum + item.quantity, 0)})
                </h2>
                
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold text-dark-green">{item.name}</h3>
                        <p className="text-sm text-dark-green/60 capitalize">{item.category}</p>
                        <p className="font-bold text-light-green">${formatPrice(item.price)}</p>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        
                        <div className="w-20 text-right font-bold text-dark-green">
                          ${formatPrice(item.price * item.quantity)}
                        </div>
                        
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 transition-colors p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Form and Summary */}
            <div className="space-y-6">
              {/* Order Summary */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-dark-green mb-4">Resumen del Pedido</h3>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Domicilio:</span>
                    <span>{form.deliveryType === 'delivery' ? '$3,000' : 'Gratis'}</span>
                  </div>
                  <div className="border-t pt-2 font-bold">
                    <div className="flex justify-between">
                      <span>Total:</span>
                      <span className="text-light-green">
                        ${formatPrice(form.deliveryType === 'delivery' ? total + 3000 : total)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Options */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-dark-green mb-4">Tipo de Entrega</h3>
                
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      checked={form.deliveryType === 'pickup'}
                      onChange={() => handleDeliveryTypeChange('pickup')}
                      className="text-light-green focus:ring-light-green"
                    />
                    <div>
                      <div className="font-medium text-dark-green">Recoger en restaurante</div>
                      <div className="text-sm text-dark-green/60">Listo en 20-30 minutos</div>
                    </div>
                  </label>
                  
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      checked={form.deliveryType === 'delivery'}
                      onChange={() => handleDeliveryTypeChange('delivery')}
                      className="text-light-green focus:ring-light-green"
                    />
                    <div>
                      <div className="font-medium text-dark-green">Domicilio</div>
                      <div className="text-sm text-dark-green/60">45-60 minutos • $3,000</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-dark-green mb-4">Información de Contacto</h3>
                
                <form onSubmit={handleSubmitOrder} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-dark-green mb-2">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-dark-green mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                    />
                  </div>
                  
                  {form.deliveryType === 'delivery' && (
                    <div>
                      <label className="block text-sm font-medium text-dark-green mb-2">
                        Dirección de entrega *
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={form.address}
                        onChange={handleInputChange}
                        placeholder="Dirección completa con barrio y referencias"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                      />
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium text-dark-green mb-2">
                      Notas especiales (opcional)
                    </label>
                    <textarea
                      name="notes"
                      rows={3}
                      value={form.notes}
                      onChange={handleInputChange}
                      placeholder="Instrucciones especiales para tu pedido..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-light-green focus:border-transparent"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-dark-green text-cream py-3 px-6 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Confirmar Pedido - ${formatPrice(form.deliveryType === 'delivery' ? total + 3000 : total)}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Order;