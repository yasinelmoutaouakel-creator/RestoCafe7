import { useState } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { OrderProvider } from './contexts/OrderContext';
import LoginView from './components/shared/LoginView';
import Sidebar from './components/shared/Sidebar';
import DashboardView from './components/shared/DashboardView';
import TableMap from './components/tables/TableMap';
import NewOrder from './components/orders/NewOrder';
import DrinksQueue from './components/roles/barista/DrinksQueue';
import KitchenQueue from './components/roles/cuisinier/KitchenQueue';
import PaymentView from './components/roles/caissier/PaymentView';

const AppContent = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) return <LoginView />;

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <DashboardView />;
      case 'tables': return <TableMap />;
      case 'newOrder': return <NewOrder />;
      case 'drinksQueue': return <DrinksQueue />;
      case 'kitchenQueue': return <KitchenQueue />;
      case 'payment': return <PaymentView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-y-auto">
        {renderView()}
      </main>
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <OrderProvider>
          <AppContent />
        </OrderProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
