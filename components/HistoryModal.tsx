import React, { useEffect, useState } from 'react';
import { X, Calendar, Search } from 'lucide-react';
import { getHistory } from '../services/storageService';
import { User, HistoryItem } from '../types';

interface HistoryModalProps {
  user: User;
  onClose: () => void;
  onSelect: (item: HistoryItem) => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ user, onClose, onSelect }) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    if (user.email) {
      setHistory(getHistory(user.email));
    }
  }, [user]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 rounded-2xl w-full max-w-2xl h-[80vh] flex flex-col border border-slate-700 shadow-2xl relative">
        <div className="flex justify-between items-center p-6 border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-white">Your Discoveries</h2>
            <p className="text-slate-400 text-sm">Recent identifications for {user.name}</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          {history.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500">
              <Search className="w-12 h-12 mb-4 opacity-50" />
              <p>No history found yet.</p>
              <button onClick={onClose} className="mt-4 text-purple-400 hover:text-purple-300 text-sm">
                Start identifying animals
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {history.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => onSelect(item)}
                  className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden hover:border-purple-500/50 transition-colors cursor-pointer group flex"
                >
                  <div className="w-24 h-24 flex-shrink-0 bg-slate-900">
                     <img 
                      src={item.thumbnail} 
                      alt={item.species} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                    />
                  </div>
                  <div className="p-3 flex flex-col justify-center min-w-0">
                    <h3 className="text-white font-medium truncate">{item.species}</h3>
                    <p className="text-slate-400 text-xs truncate mb-2">{item.data.scientificName}</p>
                    <div className="flex items-center text-slate-500 text-xs mt-auto">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(item.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};