import { useOrders } from '../../../contexts/OrderContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { ORDER_STATUS } from '../../../data/initialData';
import { Check, CreditCard, Wallet, Banknote } from 'lucide-react';

const PaymentView = () => {
  const { orders, updateOrderStatus } = useOrders();
  const { t } = useLanguage();
  
  const pendingPayment = orders.filter(o => o.status === ORDER_STATUS.READY || o.status === ORDER_STATUS.DELIVERED);

  const handlePayment = (orderId, method) => {
    updateOrderStatus(orderId, ORDER_STATUS.PAID);
    alert(`Payment received: ${method}`);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">{t('payment')}</h2>
      
      <div className="space-y-4">
        {pendingPayment.map(order => (
          <div key={order.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg">{order.ref}</h3>
                <p className="text-sm text-gray-500">Table {order.tableId}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-600">{order.total.toFixed(2)} DH</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button
                onClick={() => handlePayment(order.id, 'cash')}
                className="bg-green-500 text-white p-4 rounded-lg hover:bg-green-600 transition flex flex-col items-center gap-2"
              >
                <Banknote className="w-6 h-6" />
                <span className="text-sm">Cash</span>
              </button>
              <button
                onClick={() => handlePayment(order.id, 'card')}
                className="bg-blue-500 text-white p-4 rounded-lg hover:bg-blue-600 transition flex flex-col items-center gap-2"
              >
                <CreditCard className="w-6 h-6" />
                <span className="text-sm">Card</span>
              </button>
              <button
                onClick={() => handlePayment(order.id, 'wallet')}
                className="bg-purple-500 text-white p-4 rounded-lg hover:bg-purple-600 transition flex flex-col items-center gap-2"
              >
                <Wallet className="w-6 h-6" />
                <span className="text-sm">Wallet</span>
              </button>
              <button
                onClick={() => handlePayment(order.id, 'transfer')}
                className="bg-orange-500 text-white p-4 rounded-lg hover:bg-orange-600 transition flex flex-col items-center gap-2"
              >
                <Check className="w-6 h-6" />
                <span className="text-sm">Transfer</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentView;
