import React, { useState } from 'react';
import { Tea, TeaCategory, User } from '../types';
import TeaCard from '../components/TeaCard';
import { generateId } from '../services/storage';
import { Plus, Sparkles, Loader2, X } from 'lucide-react';
import { generateTeaDescription } from '../services/geminiService';

interface MyTeasProps {
  teas: Tea[];
  currentUser: User;
  onAddTea: (tea: Tea) => void;
  onDeleteTea: (id: string) => void;
  onUpdateTea: (tea: Tea) => void;
}

const MyTeas: React.FC<MyTeasProps> = ({ teas, currentUser, onAddTea, onDeleteTea, onUpdateTea }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<TeaCategory>(TeaCategory.OOLONG);
  const [origin, setOrigin] = useState('');
  const [year, setYear] = useState('');
  const [note, setNote] = useState('');

  const myTeas = teas.filter(t => t.ownerId === currentUser.id);

  const handleGenerateDescription = async () => {
    if (!name || !category) {
      alert("請先填寫茶名和類別");
      return;
    }
    setIsGenerating(true);
    const desc = await generateTeaDescription(name, category, origin);
    setNote(desc);
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTea: Tea = {
      id: generateId(),
      ownerId: currentUser.id,
      name,
      category,
      origin,
      year,
      note,
      isAvailable: true,
      createdAt: Date.now(),
    };
    onAddTea(newTea);
    setIsFormOpen(false);
    // Reset form
    setName('');
    setOrigin('');
    setYear('');
    setNote('');
  };

  const handleToggleStatus = (tea: Tea) => {
    onUpdateTea({ ...tea, isAvailable: !tea.isAvailable });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-stone-800">我的茶單</h2>
           <p className="text-stone-500 text-sm">管理您的收藏與交換狀態</p>
        </div>
        <button 
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">新增茶樣</span>
          <span className="sm:hidden">新增</span>
        </button>
      </div>

      {/* Add Tea Form Modal/Inline */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
              <h3 className="font-bold text-lg text-stone-800">新增茶樣</h3>
              <button onClick={() => setIsFormOpen(false)} className="text-stone-400 hover:text-stone-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">茶名 *</label>
                <input required type="text" value={name} onChange={e => setName(e.target.value)} className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:ring-emerald-500 focus:border-emerald-500" placeholder="例如：2024 梨山高冷茶" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-stone-700 mb-1">類別 *</label>
                   <select value={category} onChange={e => setCategory(e.target.value as TeaCategory)} className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:ring-emerald-500 focus:border-emerald-500">
                     {Object.values(TeaCategory).map(c => <option key={c} value={c}>{c}</option>)}
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-medium text-stone-700 mb-1">年份 (選填)</label>
                   <input type="text" value={year} onChange={e => setYear(e.target.value)} className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm" placeholder="例如：2023 春" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">產地 (選填)</label>
                <input type="text" value={origin} onChange={e => setOrigin(e.target.value)} className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm" placeholder="例如：南投鹿谷" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-stone-700">描述與備註</label>
                  <button 
                    type="button" 
                    onClick={handleGenerateDescription}
                    disabled={isGenerating || !name}
                    className={`text-xs flex items-center gap-1 px-2 py-0.5 rounded-full border transition-colors ${isGenerating || !name ? 'bg-stone-100 text-stone-400 border-stone-200' : 'bg-purple-50 text-purple-600 border-purple-200 hover:bg-purple-100'}`}
                  >
                    {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                    AI 幫寫介紹
                  </button>
                </div>
                <textarea 
                  value={note} 
                  onChange={e => setNote(e.target.value)} 
                  rows={3} 
                  className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:ring-emerald-500 focus:border-emerald-500" 
                  placeholder="口感、香氣、保存狀況..." 
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button type="button" onClick={() => setIsFormOpen(false)} className="flex-1 px-4 py-2 border border-stone-300 text-stone-700 rounded-lg text-sm font-medium hover:bg-stone-50">
                  取消
                </button>
                <button type="submit" className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700 shadow-sm">
                  確認新增
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {myTeas.map(tea => (
          <TeaCard 
            key={tea.id} 
            tea={tea} 
            isOwner={true} 
            onDelete={onDeleteTea}
            onToggleStatus={handleToggleStatus}
          />
        ))}
        
        {/* Empty State Add Button */}
        <button 
          onClick={() => setIsFormOpen(true)}
          className="group relative h-full min-h-[280px] rounded-xl border-2 border-dashed border-stone-300 hover:border-emerald-400 bg-stone-50 hover:bg-emerald-50/30 flex flex-col items-center justify-center text-stone-400 hover:text-emerald-600 transition-all"
        >
          <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
             <Plus className="w-6 h-6" />
          </div>
          <span className="font-medium">新增茶樣</span>
        </button>
      </div>
    </div>
  );
};

export default MyTeas;