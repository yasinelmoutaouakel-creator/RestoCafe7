import { LayoutDashboard, ShoppingCart, TableProperties, Receipt, LogOut, Coffee, Globe } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { ROLES } from '../../data/initialData';

const Sidebar = ({ activeView, setActiveView }) => {
  const { currentUser, logout } = useAuth();
  const { t, language, changeLanguage } = useLanguage();

  const getMenuItems = () => {
    const menus = {
      [ROLES.SUPERADMIN]: [
        { id: 'dashboard', name: t('dashboard'), icon: LayoutDashboard },
        { id: 'tables', name: t('tables'), icon: TableProperties },
        { id: 'orders', name: t('orders'), icon: ShoppingCart },
        { id: 'transactions', name: t('transactions'), icon: Receipt },
      ],
      [ROLES.SERVEUR]: [
        { id: 'tables', name: t('tables'), icon: TableProperties },
        { id: 'newOrder', name: t('newOrder'), icon: ShoppingCart },
        { id: 'myOrders', name: t('myOrders'), icon: Receipt },
      ],
      [ROLES.BARISTA]: [
        { id: 'drinksQueue', name: t('drinksQueue'), icon: Coffee },
        { id: 'dashboard', name: t('dashboard'), icon: LayoutDashboard },
      ],
      [ROLES.CUISINIER]: [
        { id: 'kitchenQueue', name: t('kitchenQueue'), icon: ShoppingCart },
        { id: 'dashboard', name: t('dashboard'), icon: LayoutDashboard },
      ],
      [ROLES.CAISSIER]: [
        { id: 'payment', name: t('payment'), icon: Receipt },
        { id: 'transactions', name: t('transactions'), icon: Receipt },
      ],
    };
    return menus[currentUser?.role] || [];
  };

  return (
    <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white h-screen flex flex-col shadow-2xl">
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
            <Coffee className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-xl font-bold">RestoCafé Pro</h1>
            <p className="text-xs text-gray-400">v5.0</p>
          </div>
        </div>
        
        <div className="bg-gray-800/50 rounded-lg p-3">
          <p className="text-sm font-medium">{currentUser?.name}</p>
          <p className="text-xs text-gray-400">{currentUser?.role}</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {getMenuItems().map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive ? 'bg-gradient-to-r from-orange-600 to-red-600 shadow-lg' : 'hover:bg-gray-700'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-700 space-y-2">
        <button
          onClick={() => changeLanguage(language === 'ar' ? 'fr' : 'ar')}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition"
        >
          <Globe className="w-5 h-5" />
          <span>{language === 'ar' ? 'Français' : 'عربي'}</span>
        </button>
        
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 transition"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">{t('logout')}</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
