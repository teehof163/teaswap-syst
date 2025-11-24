import React, { useState } from 'react';
import { ExchangeRequest, ExchangeStatus, Tea, User } from '../types';
import { Check, X, MessageCircle, ArrowRight, Clock } from 'lucide-react';

interface RequestsProps {
  requests: ExchangeRequest[];
  teas: Tea[];
  users: User[];
  currentUser: User;
  onUpdateStatus: (requestId: string, status: ExchangeStatus) => void;
}

const Requests: React.FC<RequestsProps> = ({ requests, teas, users, currentUser, onUpdateStatus }) => {
  const [activeTab, setActiveTab] = useState<'INCOMING' | 'OUTGOING'>('INCOMING');

  const getTea = (id: string) => teas.find(t => t.id === id);
  const getUser = (id: string) => users.find(u => u.id === id);

  const incoming = requests.filter(r => r.receiverId === currentUser.id).sort((a,b) => b.createdAt - a.createdAt);
  const outgoing = requests.filter(r => r.requesterId === currentUser.id).sort((a,b) => b.createdAt - a.createdAt);

  const displayedRequests = activeTab === 'INCOMING' ? incoming : outgoing;

  const StatusBadge = ({ status }: { status: ExchangeStatus }) => {
    switch (status) {
      case ExchangeStatus.PENDING:
        return <span className="px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">待回覆</span>;
      case ExchangeStatus.ACCEPTED:
        return <span className="px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">已成交</span>;
      case ExchangeStatus.REJECTED:
        return <span className="px-2 py-0.5 rounded text-xs font-medium bg-stone-100 text-stone-500 border border-stone-200">已婉拒</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
         <h2 className="text-2xl font-bold text-stone-800">交換申請</h2>
         <p className="text-stone-500 text-sm">管理您的交換提案與進度</p>
      </div>

      <div className="flex border-b border-stone-200">
        <button
          onClick={() => setActiveTab('INCOMING')}
          className={`flex-1 pb-3 text-sm font-medium text-center relative ${activeTab === 'INCOMING' ? 'text-emerald-600' : 'text-stone-500 hover:text-stone-700'}`}
        >
          收到的邀請 ({incoming.filter(r => r.status === ExchangeStatus.PENDING).length})
          {activeTab === 'INCOMING' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600"></div>}
        </button>
        <button
          onClick={() => setActiveTab('OUTGOING')}
          className={`flex-1 pb-3 text-sm font-medium text-center relative ${activeTab === 'OUTGOING' ? 'text-emerald-600' : 'text-stone-500 hover:text-stone-700'}`}
        >
          送出的邀請 ({outgoing.length})
          {activeTab === 'OUTGOING' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600"></div>}
        </button>
      </div>

      <div className="space-y-4">
        {displayedRequests.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-stone-200">
            <Clock className="w-10 h-10 text-stone-300 mx-auto mb-3" />
            <p className="text-stone-500">暫無{activeTab === 'INCOMING' ? '收到' : '送出'}的申請</p>
          </div>
        ) : (
          displayedRequests.map(req => {
            const myTea = getTea(req.requesterTeaId); // Wait, context depends on who I am
            // Let's standardise: 
            // Requester offers RequesterTea for ReceiverTea.
            
            const offeredTea = getTea(req.requesterTeaId);
            const wantedTea = getTea(req.requestedTeaId);
            const otherUser = activeTab === 'INCOMING' ? getUser(req.requesterId) : getUser(req.receiverId);

            if (!offeredTea || !wantedTea || !otherUser) return null;

            return (
              <div key={req.id} className="bg-white rounded-xl border border-stone-200 p-4 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <img src={otherUser.avatarUrl} alt={otherUser.name} className="w-10 h-10 rounded-full bg-stone-200" />
                    <div>
                      <div className="text-sm font-bold text-stone-800">{otherUser.name}</div>
                      <div className="text-xs text-stone-500">{new Date(req.createdAt).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <StatusBadge status={req.status} />
                </div>

                <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-lg mb-4">
                   <div className="flex-1">
                     <div className="text-xs text-stone-400 mb-1">對方提供</div>
                     <div className="font-medium text-stone-800 text-sm line-clamp-1">{activeTab === 'INCOMING' ? offeredTea.name : wantedTea.name}</div>
                   </div>
                   <div className="text-stone-300">
                     <ArrowRight className="w-5 h-5" />
                   </div>
                   <div className="flex-1 text-right">
                     <div className="text-xs text-stone-400 mb-1">想要交換</div>
                     <div className="font-medium text-stone-800 text-sm line-clamp-1">{activeTab === 'INCOMING' ? wantedTea.name : offeredTea.name}</div>
                   </div>
                </div>

                {req.message && (
                  <div className="text-sm text-stone-600 bg-yellow-50/50 p-3 rounded mb-4 italic">
                    "{req.message}"
                  </div>
                )}

                {/* Actions for Incoming Pending Requests */}
                {activeTab === 'INCOMING' && req.status === ExchangeStatus.PENDING && (
                  <div className="flex gap-3 mt-2">
                    <button 
                      onClick={() => onUpdateStatus(req.id, ExchangeStatus.REJECTED)}
                      className="flex-1 py-2 rounded-lg border border-stone-200 text-stone-600 text-sm font-medium hover:bg-stone-50 flex items-center justify-center gap-2"
                    >
                      <X className="w-4 h-4" /> 婉拒
                    </button>
                    <button 
                      onClick={() => onUpdateStatus(req.id, ExchangeStatus.ACCEPTED)}
                      className="flex-1 py-2 rounded-lg bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 shadow-sm flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" /> 接受交換
                    </button>
                  </div>
                )}

                {/* Success Message */}
                {req.status === ExchangeStatus.ACCEPTED && (
                  <div className="mt-4 pt-4 border-t border-stone-100">
                    <div className="bg-emerald-50 text-emerald-800 p-3 rounded-lg text-sm flex items-start gap-3">
                      <MessageCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold mb-1">交換成立！</p>
                        <p>請聯繫 {otherUser.name} ({otherUser.email}) 安排寄送。</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Requests;