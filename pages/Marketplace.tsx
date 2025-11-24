import React, { useState } from 'react';
import { Tea, TeaCategory, User } from '../types';
import TeaCard from '../components/TeaCard';
import { Search, Filter, X } from 'lucide-react';

interface MarketplaceProps {
  teas: Tea[];
  currentUser: User;
  onExchangeRequest: (tea: Tea) => void;
}

const Marketplace: React.FC<MarketplaceProps> = ({ teas, currentUser, onExchangeRequest }) => {
  const [filterCategory, setFilterCategory] = useState<TeaCategory | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter logic: Only show AVAILABLE teas that DO NOT belong to current user
  const displayedTeas = teas.filter(tea => {
    const isNotMine = tea.ownerId !== currentUser.id;
    const matchesCategory = filterCategory === 'ALL' || tea.category === filterCategory;
    const matchesSearch = tea.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          tea.origin?.toLowerCase().includes(searchTerm.toLowerCase());
    
    // In marketplace, we generally only show available teas, unless we implement a "Show All" toggle
    return isNotMine && matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div>
          <h2 className="text-2xl font-bold text-stone-800">茶樣市集</h2>
          <p className="text-stone-500 text-sm">探索來自各地茶友的珍藏</p>
        </div>
        
        <div className="w-full md:w-auto flex gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="搜尋茶名、產地..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Categories Scrollable */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar">
        <button
          onClick={() => setFilterCategory('ALL')}
          className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
            filterCategory === 'ALL' 
              ? 'bg-emerald-600 text-white border-emerald-600' 
              : 'bg-white text-stone-600 border-stone-200 hover:border-emerald-400'
          }`}
        >
          全部
        </button>
        {Object.values(TeaCategory).map(cat => (
           <button
           key={cat}
           onClick={() => setFilterCategory(cat)}
           className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
             filterCategory === cat
               ? 'bg-emerald-600 text-white border-emerald-600' 
               : 'bg-white text-stone-600 border-stone-200 hover:border-emerald-400'
           }`}
         >
           {cat}
         </button>
        ))}
      </div>

      {/* Grid */}
      {displayedTeas.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedTeas.map(tea => (
            <TeaCard 
              key={tea.id} 
              tea={tea} 
              isOwner={false} 
              onExchange={onExchangeRequest}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-stone-300">
          <Filter className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-stone-600">沒有找到相關茶樣</h3>
          <p className="text-stone-400 text-sm mt-1">試試調整搜尋關鍵字或分類</p>
          {(filterCategory !== 'ALL' || searchTerm) && (
            <button 
              onClick={() => {setFilterCategory('ALL'); setSearchTerm('')}}
              className="mt-4 text-emerald-600 font-medium text-sm hover:underline"
            >
              清除篩選
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Marketplace;