import { useState } from 'react';
import { useOrders } from '../../contexts/OrderContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { initialProducts } from '../../data/initialData';
import { ShoppingCart, Plus, Minus } from 'lucide-react';

const NewOrder = () => {
  const { addOrder } = useOrders();
  const { t } = useLanguage();
  const [selectedTable, setSelectedTable] = useState(1);
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.productId === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.productId === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { 
        productId: product.id,
        productName: product.name,
        quantity: 1,
        priceEach: product.price,
        targetRole: product.targetRole
      }]);
    }
  };

  const updateQuantity = (productId, delta) => {
    setCart(cart.map(item =>
      item.productId === productId
        ? { ...item, quantity: Math.max(0, item.quantity + delta) }
        : item
    ).filter(item => item.quantity > 0));
  };

  const total = cart.reduce((sum, item) => sum + (item.priceEach * item.quantity), 0);

  const handleSubmit = () => {
    if (cart.length === 0) return;
    addOrder({ tableId: selectedTable, items: cart, total });
    setCart([]);
    alert('Order created successfully!');
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">{t('newOrder')}</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Table</label>
            <select 
              value={selectedTable}
              onChange={(e) => setSelectedTable(Number(e.target.value))}
              className="w-full px-4 py-2 border rounded-lg"
            >
              {[1,2,3,4,5,6].map(n => (
                <option key={n} value={n}>Table {n}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {initialProducts.map(product => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                className="bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transition border-2 border-transparent hover:border-orange-500"
              >
                <div className="text-3xl mb-2">☕</div>
                <h3 className="font-bold">{product.name}</h3>
                <p className="text-sm text-gray-600">{product.nameAr}</p>
                <p className="text-orange-600 font-bold mt-2">{product.price} DH</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <ShoppingCart className="w-6 h-6" />
            <h3 className="text-xl font-bold">Cart</h3>
          </div>

          <div className="space-y-3 mb-4">
            {cart.map(item => (
              <div key={item.productId} className="flex items-center justify-between py-2 border-b">
                <div className="flex-1">
                  <p className="font-medium">{item.productName}</p>
                  <p className="text-sm text-gray-500">{item.priceEach} DH</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.productId, -1)}
                    className="bg-gray-200 p-1 rounded hover:bg-gray-300"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.productId, 1)}
                    className="bg-gray-200 p-1 rounded hover:bg-gray-300"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between text-xl font-bold mb-4">
              <span>{t('total')}:</span>
              <span>{total.toFixed(2)} DH</span>
            </div>
            <button
              onClick={handleSubmit}
              disabled={cart.length === 0}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewOrder;
