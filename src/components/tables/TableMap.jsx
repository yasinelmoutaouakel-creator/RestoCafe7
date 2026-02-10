import { useLanguage } from '../../contexts/LanguageContext';
import { initialTables, TABLE_STATUS } from '../../data/initialData';
import { useState } from 'react';

const TableMap = () => {
  const { t } = useLanguage();
  const [tables] = useState(initialTables);

  const getStatusColor = (status) => {
    switch(status) {
      case TABLE_STATUS.EMPTY: return 'bg-green-500 hover:bg-green-600';
      case TABLE_STATUS.OCCUPIED: return 'bg-red-500 hover:bg-red-600';
      case TABLE_STATUS.RESERVED: return 'bg-blue-500 hover:bg-blue-600';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">{t('tables')}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {tables.map(table => (
          <button
            key={table.id}
            className={`${getStatusColor(table.status)} text-white p-6 rounded-xl shadow-lg transition transform hover:scale-105`}
          >
            <div className="text-4xl font-bold mb-2">#{table.number}</div>
            <div className="text-sm">{t(table.status)}</div>
            <div className="text-xs mt-2">👥 {table.capacity}</div>
          </button>
        ))}
      </div>

      <div className="mt-6 flex gap-4 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-sm">{t('empty')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-sm">{t('occupied')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span className="text-sm">{t('reserved')}</span>
        </div>
      </div>
    </div>
  );
};

export default TableMap;
