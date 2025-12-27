
import React, { useState } from 'react';
import { Appointment } from '../types';

interface AppointmentTrackerProps {
  appointments: Appointment[];
  onAdd: (appt: Appointment) => void;
  onToggle: (id: string) => void;
}

const AppointmentTracker: React.FC<AppointmentTrackerProps> = ({ appointments, onAdd, onToggle }) => {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date) return;
    onAdd({
      id: crypto.randomUUID(),
      title,
      date,
      time,
      notes,
      completed: false
    });
    setTitle('');
    setDate('');
    setTime('');
    setNotes('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Medical Appointments</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 text-white p-3 rounded-2xl shadow-lg hover:scale-105 transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl shadow-xl border border-indigo-50 animate-slideIn">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Appointment Title</label>
              <input 
                type="text" 
                required 
                className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:border-indigo-500" 
                placeholder="e.g. 6-month checkup"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Date</label>
                <input 
                  type="date" 
                  required 
                  className="w-full px-4 py-2 rounded-xl border border-slate-200" 
                  value={date}
                  onChange={e => setDate(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Time</label>
                <input 
                  type="time" 
                  className="w-full px-4 py-2 rounded-xl border border-slate-200" 
                  value={time}
                  onChange={e => setTime(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Notes (Optional)</label>
              <textarea 
                className="w-full px-4 py-2 rounded-xl border border-slate-200 h-20" 
                placeholder="Ask about sleeping patterns..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
              />
            </div>
            <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl shadow-lg">Schedule Visit</button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {appointments.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-400">No appointments scheduled.</p>
          </div>
        ) : (
          appointments.map(a => (
            <div key={a.id} className={`p-4 rounded-3xl border transition-all ${a.completed ? 'bg-slate-50 opacity-60' : 'bg-white shadow-sm border-slate-100'}`}>
              <div className="flex items-start justify-between">
                <div className="flex space-x-3">
                  <div className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                    a.completed ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-200'
                  }`} onClick={() => onToggle(a.id)}>
                    {a.completed && <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
                  </div>
                  <div>
                    <h4 className={`font-bold text-slate-800 ${a.completed ? 'line-through' : ''}`}>{a.title}</h4>
                    <p className="text-[10px] text-slate-500 mt-1">{new Date(a.date).toLocaleDateString()} at {a.time || 'TBD'}</p>
                    {a.notes && <p className="text-xs text-slate-400 mt-2 bg-slate-50 p-2 rounded-lg border border-slate-100 italic">{a.notes}</p>}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AppointmentTracker;
