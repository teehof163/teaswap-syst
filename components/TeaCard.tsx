import React from 'react';
import { Tea, TeaCategory } from '../types';
import { Leaf, Calendar, MapPin, Repeat2 } from 'lucide-react';

interface TeaCardProps {
  tea: Tea;
  isOwner: boolean;
  onExchange?: (tea: Tea) => void;
  onDelete?: (id: string) => void;
  onToggleStatus?: (tea: Tea) => void;
}

const CategoryColors: Record<TeaCategory, string> = {
  [TeaCategory.GREEN]: 'bg-green-100 text-green-800 border-green-200',
  [TeaCategory.BLACK]: 'bg-red-100 text-red-800 border-red-200',
  [TeaCategory.OOLONG]: 'bg-amber-100 text-amber-800 border-amber-200',
  [TeaCategory.WHITE]: 'bg-slate-100 text-slate-800 border-slate-200',
  [TeaCategory.PUERH]: 'bg-stone-800 text-stone-100 border-stone-600',
  [TeaCategory.ORANGE]: 'bg-orange-100 text-orange-800 border-orange-200',
  [TeaCategory.YELLOW]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  [TeaCategory.FLOWER]: 'bg-pink-100 text-pink-800 border-pink-200',
  [TeaCategory.OTHER]: 'bg-gray-100 text-gray-800 border-gray-200',
};

const TeaCard: React.FC<TeaCardProps> = ({ tea, isOwner, onExchange, onDelete, onToggleStatus }) => {
  return (
    <div className={`relative bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden flex flex-col h-full transition-all hover:shadow-md ${!tea.isAvailable && !isOwner ? 'opacity-60' : ''}`}>
      {/* Header Band */}
      <div className={`h-2 w-full ${tea.isAvailable ? 'bg-emerald-500' : 'bg-stone-300'}`}></div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <span className={`px-2 py-1 rounded-md text-xs font-medium border ${CategoryColors[tea.category]}`}>
            {tea.category}
          </span>
          {tea.isAvailable ? (
            <span className="flex items-center text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-full">
              <Repeat2 className="w-3 h-3 mr-1" /> 可交換
            </span>
          ) : (
            <span className="text-xs text-stone-400 font-medium bg-stone-100 px-2 py-1 rounded-full">
              暫不交換
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-stone-800 mb-2 leading-tight">{tea.name}</h3>

        <div className="text-xs text-stone-500 space-y-1 mb-4">
          {tea.origin && (
            <div className="flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              {tea.origin}
            </div>
          )}
          {tea.year && (
            <div className="flex items-center">
              <Calendar className="w-3 h-3 mr-1" />
              {tea.year}
            </div>
          )}
        </div>

        <p className="text-sm text-stone-600 italic mb-4 line-clamp-3 flex-1 bg-stone-50 p-2 rounded-md">
          {tea.note || "暫無描述"}
        </p>

        {/* Actions */}
        <div className="mt-auto pt-4 border-t border-stone-100">
          {isOwner ? (
            <div className="flex gap-2">
               <button 
                onClick={() => onToggleStatus && onToggleStatus(tea)}
                className={`flex-1 text-sm py-2 px-3 rounded-lg font-medium transition-colors ${tea.isAvailable ? 'bg-stone-100 text-stone-600 hover:bg-stone-200' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'}`}
              >
                {tea.isAvailable ? '設為保留' : '設為可換'}
              </button>
              <button 
                onClick={() => onDelete && onDelete(tea.id)}
                className="text-sm py-2 px-3 rounded-lg font-medium bg-red-50 text-red-500 hover:bg-red-100"
              >
                刪除
              </button>
            </div>
          ) : (
            <button
              onClick={() => onExchange && onExchange(tea)}
              disabled={!tea.isAvailable}
              className={`w-full py-2.5 rounded-lg font-bold text-sm flex items-center justify-center transition-colors
                ${tea.isAvailable 
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm' 
                  : 'bg-stone-200 text-stone-400 cursor-not-allowed'}`}
            >
              <Repeat2 className="w-4 h-4 mr-2" />
              {tea.isAvailable ? '提出交換' : '暫不可換'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeaCard;