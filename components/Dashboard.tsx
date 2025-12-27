
import React from 'react';
import { HealthData } from '../types';

interface DashboardProps {
  data: HealthData;
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const today = new Date();
  const next7Days = new Date();
  next7Days.setDate(today.getDate() + 7);

  const upcomingVaccines = data.immunizations
    .filter(v => v.status === 'pending' && new Date(v.dueDate) <= next7Days)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  const upcomingAppts = data.appointments
    .filter(a => !a.completed && new Date(a.date) <= next7Days)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const latestGrowth = data.growthLogs[data.growthLogs.length - 1];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-3xl p-6 text-white shadow-xl">
        <h2 className="text-2xl font-bold">Hello, Parent! 👋</h2>
        <p className="opacity-80 text-sm mt-1">{data.profile?.name} is thriving.</p>
        
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 text-center border border-white/10">
            <span className="block text-[10px] uppercase opacity-60 font-bold">Weight</span>
            <span className="text-lg font-bold">{latestGrowth?.weight || data.profile?.birthWeight}kg</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 text-center border border-white/10">
            <span className="block text-[10px] uppercase opacity-60 font-bold">Height</span>
            <span className="text-lg font-bold">{latestGrowth?.height || data.profile?.birthHeight}cm</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 text-center border border-white/10">
            <span className="block text-[10px] uppercase opacity-60 font-bold">Vaccines</span>
            <span className="text-lg font-bold">
              {data.immunizations.filter(v => v.status === 'completed').length}/{data.immunizations.length}
            </span>
          </div>
        </div>
      </div>

      {/* Notifications / Alerts */}
      <section className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <h3 className="font-bold text-slate-800">Alerts & Reminders</h3>
        </div>

        {upcomingVaccines.length === 0 && upcomingAppts.length === 0 ? (
          <p className="text-slate-400 text-sm py-2 italic text-center">Nothing urgent in the next 7 days.</p>
        ) : (
          <div className="space-y-3">
            {upcomingVaccines.map(v => (
              <div key={v.vaccineId} className="flex items-center justify-between p-3 bg-blue-50 rounded-2xl border border-blue-100">
                <div className="flex items-center space-x-3">
                  <div className="text-blue-500 bg-white p-2 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">{v.name}</p>
                    <p className="text-[10px] text-slate-500">Due {new Date(v.dueDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className="text-[10px] font-black text-blue-600 uppercase">Vaccine</span>
              </div>
            ))}
            {upcomingAppts.map(a => (
              <div key={a.id} className="flex items-center justify-between p-3 bg-indigo-50 rounded-2xl border border-indigo-100">
                <div className="flex items-center space-x-3">
                  <div className="text-indigo-500 bg-white p-2 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">{a.title}</p>
                    <p className="text-[10px] text-slate-500">{new Date(a.date).toLocaleDateString()} at {a.time}</p>
                  </div>
                </div>
                <span className="text-[10px] font-black text-indigo-600 uppercase">Visit</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Next Milestone</p>
          <p className="text-sm font-bold text-slate-700 mt-2 line-clamp-2">
            {data.milestones.find(m => !m.isAchieved)?.description || "Complete!"}
          </p>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Schedule</p>
          <div className="flex items-center space-x-2 mt-2">
             <div className="w-2 h-2 rounded-full bg-green-500"></div>
             <p className="text-sm font-bold text-slate-700 uppercase">{data.scheduleType}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
