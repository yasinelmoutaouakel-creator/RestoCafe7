import { createContext, useContext, useState, useEffect } from 'react';
import { getData, saveData, ORDER_STATUS } from '../data/initialData';

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [tables, setTables] = useState([]);

  useEffect(() => {
    const savedOrders = getData('orders') || [];
    const savedTables = getData('tables') || [];
    setOrders(savedOrders);
    setTables(savedTables);
  }, []);

  const addOrder = (order) => {
    const newOrder = { 
      ...order, 
      id: Date.now(),
      ref: `SUP-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${String(orders.length + 1).padStart(4, '0')}`,
      createdAt: new Date().toISOString(),
      status: ORDER_STATUS.PENDING 
    };
    const updated = [...orders, newOrder];
    setOrders(updated);
    saveData('orders', updated);
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status } : o);
    setOrders(updated);
    saveData('orders', updated);
  };

  const getOrdersByStatus = (status) => orders.filter(o => o.status === status);
  
  const getOrdersByRole = (role) => orders.filter(o => 
    o.items.some(item => item.targetRole === role)
  );

  return (
    <OrderContext.Provider value={{ 
      orders, 
      tables,
      addOrder, 
      updateOrderStatus,
      getOrdersByStatus,
      getOrdersByRole
    }}>
      {children}
    </OrderContext.Provider>
  );
};
