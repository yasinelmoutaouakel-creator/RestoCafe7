import { useOrders } from '../../../contexts/OrderContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { ROLES, ORDER_STATUS } from '../../../data/initialData';
import { Clock, Check } from 'lucide-react';

const DrinksQueue = () => {
  const { orders, updateOrderStatus } = useOrders();
  const { t } = useLanguage();
  
  const drinkOrders = orders.filter(o => 
    o.items.some(item => item.targetRole === ROLES.BARISTA) &&
    o.status !== ORDER_STATUS.VALIDATED
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">{t('drinksQueue')}</h2>
      
      <div className="space-y-4">
        {drinkOrders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Coffee className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p>No drink orders</p>
          </div>
        ) : (
          drinkOrders.map(order => (
            <div key={order.id} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg">{order.ref}</h3>
                  <p className="text-sm text-gray-500">Table {order.tableId}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateOrderStatus(order.id, ORDER_STATUS.IN_PREPARATION)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition flex items-center gap-2"
                  >
                    <Clock className="w-4 h-4" />
                    {t('pending')}
                  </button>
                  <button
                    onClick={() => updateOrderStatus(order.id, ORDER_STATUS.READY)}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    {t('ready')}
                  </button>
                </div>
              </div>
              
              <div className="space-y-2">
                {order.items.filter(item => item.targetRole === ROLES.BARISTA).map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b">
                    <span>{item.productName} x{item.quantity}</span>
                    <span className="font-semibold">{item.priceEach * item.quantity} DH</span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DrinksQueue;
