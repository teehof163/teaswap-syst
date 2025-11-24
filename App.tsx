import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ExchangeRequest, ExchangeStatus, GlobalState, Tea, User } from './types';
import { getStorageData, saveStorageData, generateId, resetStorage } from './services/storage';
import Layout from './components/Layout';
import Marketplace from './pages/Marketplace';
import MyTeas from './pages/MyTeas';
import Requests from './pages/Requests';

const App: React.FC = () => {
  const [data, setData] = useState<GlobalState | null>(null);
  const [exchangeModal, setExchangeModal] = useState<{ isOpen: boolean; targetTea: Tea | null }>({ isOpen: false, targetTea: null });
  const [selectedMyTeaId, setSelectedMyTeaId] = useState<string>('');
  const [exchangeMessage, setExchangeMessage] = useState('');

  // Load Data
  useEffect(() => {
    const loadedData = getStorageData();
    setData(loadedData);
  }, []);

  // Save Data on Change
  useEffect(() => {
    if (data) {
      saveStorageData(data);
    }
  }, [data]);

  if (!data || !data.currentUser) {
    return <div className="min-h-screen flex items-center justify-center bg-stone-50"><div className="animate-pulse text-emerald-800 font-bold">Loading TeaSwap...</div></div>;
  }

  // --- Actions ---

  const handleAddTea = (newTea: Tea) => {
    setData(prev => prev ? { ...prev, teas: [newTea, ...prev.teas] } : null);
  };

  const handleDeleteTea = (teaId: string) => {
    if (!window.confirm("確定要刪除這個茶樣嗎？")) return;
    setData(prev => prev ? { ...prev, teas: prev.teas.filter(t => t.id !== teaId) } : null);
  };

  const handleUpdateTea = (updatedTea: Tea) => {
    setData(prev => prev ? { ...prev, teas: prev.teas.map(t => t.id === updatedTea.id ? updatedTea : t) } : null);
  };

  const handleExchangeRequest = (targetTea: Tea) => {
    // Open Modal
    setExchangeModal({ isOpen: true, targetTea });
    setSelectedMyTeaId('');
    setExchangeMessage('');
  };

  const submitExchange = () => {
    if (!exchangeModal.targetTea || !selectedMyTeaId || !data.currentUser) return;

    const newRequest: ExchangeRequest = {
      id: generateId(),
      requesterId: data.currentUser.id,
      receiverId: exchangeModal.targetTea.ownerId,
      requesterTeaId: selectedMyTeaId,
      requestedTeaId: exchangeModal.targetTea.id,
      status: ExchangeStatus.PENDING,
      message: exchangeMessage,
      createdAt: Date.now(),
    };

    setData(prev => prev ? { ...prev, exchanges: [...prev.exchanges, newRequest] } : null);
    setExchangeModal({ isOpen: false, targetTea: null });
    alert("交換申請已送出！");
  };

  const handleUpdateExchangeStatus = (requestId: string, status: ExchangeStatus) => {
    setData(prev => {
        if (!prev) return null;
        
        // If Accepted, mark teas as unavailable? 
        // For MVP, let's keep them available but maybe add a visual indicator later.
        // Or strictly follow logic: if accepted, mark both teas unavailable?
        // Let's keep it simple: just update status.
        
        return {
            ...prev,
            exchanges: prev.exchanges.map(ex => ex.id === requestId ? { ...ex, status } : ex)
        };
    });
  };

  const handleLogout = () => {
    // For demo, just reload or reset to u1
    alert("此為演示版，重新整理頁面可重置資料。");
  };

  const myAvailableTeas = data.teas.filter(t => t.ownerId === data.currentUser?.id && t.isAvailable);
  const pendingCount = data.exchanges.filter(e => e.receiverId === data.currentUser?.id && e.status === ExchangeStatus.PENDING).length;

  return (
    <HashRouter>
      <Layout user={data.currentUser} onLogout={handleLogout} notificationCount={pendingCount}>
        <Routes>
          <Route path="/" element={<Marketplace teas={data.teas} currentUser={data.currentUser} onExchangeRequest={handleExchangeRequest} />} />
          <Route path="/my-teas" element={<MyTeas teas={data.teas} currentUser={data.currentUser} onAddTea={handleAddTea} onDeleteTea={handleDeleteTea} onUpdateTea={handleUpdateTea} />} />
          <Route path="/requests" element={<Requests requests={data.exchanges} teas={data.teas} users={data.users} currentUser={data.currentUser} onUpdateStatus={handleUpdateExchangeStatus} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>

      {/* Exchange Modal */}
      {exchangeModal.isOpen && exchangeModal.targetTea && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-white rounded-t-2xl md:rounded-2xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
             <div className="p-5 border-b border-stone-100">
                <h3 className="text-lg font-bold text-stone-800">提出交換</h3>
                <p className="text-sm text-stone-500">您想交換 <span className="text-emerald-700 font-bold">{exchangeModal.targetTea.name}</span></p>
             </div>
             
             <div className="p-5 overflow-y-auto">
               <label className="block text-sm font-medium text-stone-700 mb-3">選擇您要用來交換的茶樣：</label>
               
               {myAvailableTeas.length > 0 ? (
                 <div className="space-y-2 mb-4">
                   {myAvailableTeas.map(tea => (
                     <label key={tea.id} className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${selectedMyTeaId === tea.id ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500' : 'border-stone-200 hover:bg-stone-50'}`}>
                       <input 
                         type="radio" 
                         name="myTea" 
                         value={tea.id} 
                         checked={selectedMyTeaId === tea.id}
                         onChange={(e) => setSelectedMyTeaId(e.target.value)}
                         className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-stone-300"
                       />
                       <div className="ml-3">
                         <div className="text-sm font-medium text-stone-800">{tea.name}</div>
                         <div className="text-xs text-stone-500">{tea.category}</div>
                       </div>
                     </label>
                   ))}
                 </div>
               ) : (
                  <div className="p-4 bg-yellow-50 text-yellow-800 rounded-lg text-sm mb-4">
                    您目前沒有設定為「可交換」的茶樣。請先至「我的茶單」新增或開啟權限。
                  </div>
               )}

               <label className="block text-sm font-medium text-stone-700 mb-2">留言 (選填)：</label>
               <textarea
                 className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                 rows={2}
                 placeholder="例如：我有這款茶的不同年份..."
                 value={exchangeMessage}
                 onChange={(e) => setExchangeMessage(e.target.value)}
               />
             </div>

             <div className="p-5 border-t border-stone-100 flex gap-3 bg-stone-50">
               <button 
                 onClick={() => setExchangeModal({ isOpen: false, targetTea: null })}
                 className="flex-1 py-2.5 rounded-lg border border-stone-300 text-stone-700 font-medium hover:bg-white transition-colors"
               >
                 取消
               </button>
               <button 
                 onClick={submitExchange}
                 disabled={!selectedMyTeaId}
                 className={`flex-1 py-2.5 rounded-lg text-white font-bold shadow-sm transition-colors ${selectedMyTeaId ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-stone-300 cursor-not-allowed'}`}
               >
                 送出申請
               </button>
             </div>
           </div>
        </div>
      )}
    </HashRouter>
  );
};

export default App;