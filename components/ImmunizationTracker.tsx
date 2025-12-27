
import React, { useState } from 'react';
import { ImmunizationRecord } from '../types';

interface ImmunizationTrackerProps {
  records: ImmunizationRecord[];
  onUpdate: (id: string, date?: string) => void;
  onAddCustom: (name: string, dueDate: string) => void;
}

const ImmunizationTracker: React.FC<ImmunizationTrackerProps> = ({ records, onUpdate, onAddCustom }) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customDate, setCustomDate] = useState('');

  const filtered = records.filter(r => {
    if (filter === 'all') return true;
    return r.status === filter;
  });

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName || !customDate) return;
    onAddCustom(customName, customDate);
    setCustomName('');
    setCustomDate('');
    setShowCustomForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Immunization</h2>
        <button 
          onClick={() => setShowCustomForm(!showCustomForm)}
          className="text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-tighter"
        >
          + Custom
        </button>
      </div>

      {showCustomForm && (
        <form onSubmit={handleAddCustom} className="bg-indigo-600 p-5 rounded-3xl text-white space-y-3 shadow-xl">
           <h3 className="text-xs font-bold uppercase tracking-widest opacity-80">Add Extra Dose / Vaccine</h3>
           <input 
              type="text" 
              className="w-full bg-indigo-700 border-none rounded-xl px-4 py-2 text-sm placeholder-indigo-300 focus:ring-2 focus:ring-white outline-none" 
              placeholder="Vaccine Name"
              value={customName}
              onChange={e => setCustomName(e.target.value)}
           />
           <input 
              type="date" 
              className="w-full bg-indigo-700 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-white outline-none" 
              value={customDate}
              onChange={e => setCustomDate(e.target.value)}
           />
           <button type="submit" className="w-full bg-white text-indigo-600 font-bold py-2 rounded-xl text-sm">Add to Schedule</button>
        </form>
      )}

      <div className="bg-slate-200 p-1 rounded-xl flex">
        {(['all', 'pending', 'completed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-1 py-2 rounded-lg text-xs font-black transition-all ${
              filter === f ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3">
        {filtered.map((v) => (
          <div key={v.vaccineId} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 transition-all">
            <div className="flex justify-between items-start">
              <div className="flex space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${v.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                   {v.status === 'completed' ? (
                     <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                   ) : (
                     <span className="text-[10px] font-bold">!</span>
                   )}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">{v.name}</h3>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-tighter">Due: {new Date(v.dueDate).toLocaleDateString()}</p>
                </div>
              </div>
              
              {v.status === 'pending' ? (
                <button
                  onClick={() => onUpdate(v.vaccineId, new Date().toISOString().split('T')[0])}
                  className="bg-indigo-50 text-indigo-600 text-[10px] font-black px-3 py-1 rounded-lg border border-indigo-100 hover:bg-indigo-600 hover:text-white transition-all"
                >
                  LOG
                </button>
              ) : (
                <button 
                  onClick={() => onUpdate(v.vaccineId)}
                  className="text-slate-300 text-[9px] font-bold uppercase hover:text-red-400"
                >
                  Undo
                </button>
              )}
            </div>
            
            {v.administeredDate && (
              <div className="mt-2 pt-2 border-t border-slate-50 flex items-center space-x-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Received:</span>
                <span className="text-[9px] font-black text-slate-600">{new Date(v.administeredDate).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImmunizationTracker;
