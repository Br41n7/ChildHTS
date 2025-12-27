
import React, { useState, useEffect } from 'react';
import { HealthData, ChildProfile, ImmunizationRecord, Appointment, ScheduleType, NotificationSettings } from './types';
import { WHO_SCHEDULE, CDC_SCHEDULE, MILESTONES_DATA } from './constants';
import Dashboard from './components/Dashboard';
import ProfileSetup from './components/ProfileSetup';
import ImmunizationTracker from './components/ImmunizationTracker';
import GrowthTracker from './components/GrowthTracker';
import MilestoneTracker from './components/MilestoneTracker';
import GeminiHealthAssistant from './components/GeminiHealthAssistant';
import Navigation from './components/Navigation';
import AppointmentTracker from './components/AppointmentTracker';
import Settings from './components/Settings';

const STORAGE_KEY = 'tottracker_data_v2';

const App: React.FC = () => {
  const [data, setData] = useState<HealthData>({
    profile: null,
    immunizations: [],
    growthLogs: [],
    milestones: [],
    appointments: [],
    scheduleType: 'WHO',
    notificationSettings: {
      remindDaysBefore: 3,
      enablePush: true,
      enableEmail: false,
    }
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'vaccines' | 'growth' | 'appointments' | 'more'>('dashboard');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse stored data", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const generateVaccines = (dobStr: string, type: ScheduleType): ImmunizationRecord[] => {
    const dob = new Date(dobStr);
    const schedule = type === 'WHO' ? WHO_SCHEDULE : type === 'CDC' ? CDC_SCHEDULE : [];
    return schedule.map(v => {
      const dueDate = new Date(dob);
      dueDate.setDate(dueDate.getDate() + (v.weeks * 7));
      return {
        vaccineId: v.id,
        name: v.name,
        dueDate: dueDate.toISOString().split('T')[0],
        status: 'pending'
      };
    });
  };

  const handleProfileUpdate = (profile: ChildProfile) => {
    const initialVaccines = generateVaccines(profile.dob, 'WHO');
    const initialMilestones = MILESTONES_DATA.map(m => ({ ...m, isAchieved: false }));
    setData(prev => ({
      ...prev,
      profile,
      immunizations: initialVaccines,
      milestones: initialMilestones as any,
    }));
  };

  const updateVaccine = (vaccineId: string, date?: string) => {
    setData(prev => ({
      ...prev,
      immunizations: prev.immunizations.map(v => 
        v.vaccineId === vaccineId 
          ? { ...v, status: date ? 'completed' : 'pending', administeredDate: date } 
          : v
      )
    }));
  };

  const addCustomVaccine = (name: string, dueDate: string) => {
    const newVax: ImmunizationRecord = {
      vaccineId: `custom-${Date.now()}`,
      name,
      dueDate,
      status: 'pending'
    };
    setData(prev => ({
      ...prev,
      immunizations: [...prev.immunizations, newVax].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    }));
  };

  const changeSchedule = (type: ScheduleType) => {
    if (!data.profile) return;
    const completed = data.immunizations.filter(v => v.status === 'completed');
    const newPending = generateVaccines(data.profile.dob, type);
    
    // Filter out ones that are already completed by name (rough match)
    const filteredNewPending = newPending.filter(nv => !completed.some(cv => cv.name === nv.name));

    setData(prev => ({
      ...prev,
      scheduleType: type,
      immunizations: [...completed, ...filteredNewPending].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    }));
  };

  const addAppointment = (appt: Appointment) => {
    setData(prev => ({ ...prev, appointments: [...prev.appointments, appt].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()) }));
  };

  const toggleAppointment = (id: string) => {
    setData(prev => ({
      ...prev,
      appointments: prev.appointments.map(a => a.id === id ? { ...a, completed: !a.completed } : a)
    }));
  };

  const updateSettings = (settings: NotificationSettings) => {
    setData(prev => ({ ...prev, notificationSettings: settings }));
  };

  if (!data.profile) return <ProfileSetup onComplete={handleProfileUpdate} />;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b px-4 py-4 sticky top-0 z-20 shadow-sm">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">TotTracker</h1>
              <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">{data.scheduleType} Schedule</p>
            </div>
          </div>
          <div className="text-right">
             <p className="text-xs font-bold text-slate-700">{data.profile.name}</p>
             <p className="text-[10px] text-slate-400">Card ID: {data.profile.id.slice(0, 8)}</p>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-24 px-4 pt-6 max-w-4xl mx-auto w-full">
        {activeTab === 'dashboard' && <Dashboard data={data} />}
        {activeTab === 'vaccines' && <ImmunizationTracker records={data.immunizations} onUpdate={updateVaccine} onAddCustom={addCustomVaccine} />}
        {activeTab === 'growth' && <GrowthTracker logs={data.growthLogs} onAdd={(l) => setData(p => ({ ...p, growthLogs: [...p.growthLogs, l] }))} profile={data.profile} />}
        {activeTab === 'appointments' && <AppointmentTracker appointments={data.appointments} onAdd={addAppointment} onToggle={toggleAppointment} />}
        {activeTab === 'more' && (
          <div className="space-y-8 pb-10">
            <MilestoneTracker milestones={data.milestones} onToggle={(id) => {
              setData(p => ({ ...p, milestones: p.milestones.map(m => m.id === id ? { ...m, isAchieved: !m.isAchieved } : m) as any }));
            }} />
            <Settings data={data} onUpdateSettings={updateSettings} onChangeSchedule={changeSchedule} />
            <GeminiHealthAssistant data={data} />
          </div>
        )}
      </main>

      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
