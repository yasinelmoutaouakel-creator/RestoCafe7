import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { TrendingUp, Package, Users, Receipt } from 'lucide-react';

const DashboardView = () => {
  const { currentUser } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="p-6 space-y-6">
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold">{t('welcome')}, {currentUser?.name}! 👋</h1>
        <p className="mt-2 text-orange-100">{currentUser?.role}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Orders', value: '12', icon: Receipt, color: 'blue' },
          { label: 'Revenue', value: '1,250 DH', icon: TrendingUp, color: 'green' },
          { label: 'Preparing', value: '5', icon: Package, color: 'purple' },
          { label: 'Ready', value: '3', icon: Users, color: 'orange' },
        ].map((stat, i) => (
          <div key={i} className={`bg-white p-6 rounded-xl shadow-lg border-r-4 border-${stat.color}-500`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
              </div>
              <div className={`bg-${stat.color}-100 p-3 rounded-lg`}>
                <stat.icon className={`w-8 h-8 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardView;
