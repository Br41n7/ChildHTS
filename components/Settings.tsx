
import React from 'react';
import { HealthData, ScheduleType, NotificationSettings } from '../types';

interface SettingsProps {
  data: HealthData;
  onUpdateSettings: (settings: NotificationSettings) => void;
  onChangeSchedule: (type: ScheduleType) => void;
}

const Settings: React.FC<SettingsProps> = ({ data, onUpdateSettings, onChangeSchedule }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Customize Tracker</h2>
      
      {/* Schedule Selection */}
      <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Immunization Standard</h3>
        <div className="flex space-x-2">
          {(['WHO', 'CDC', 'Custom'] as ScheduleType[]).map(type => (
            <button
              key={type}
              onClick={() => onChangeSchedule(type)}
              className={`flex-1 py-3 px-2 rounded-2xl text-xs font-black transition-all border ${
                data.scheduleType === type 
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg scale-105' 
                : 'bg-white text-slate-400 border-slate-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-slate-400 mt-3 italic">
          * Changing standard will regenerate pending vaccines based on DOB.
        </p>
      </section>

      {/* Notifications */}
      <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Reminders & Notifications</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Lead time (days)</span>
            <select 
              className="bg-slate-100 px-3 py-1 rounded-lg text-sm font-bold text-indigo-600 outline-none"
              value={data.notificationSettings.remindDaysBefore}
              onChange={e => onUpdateSettings({ ...data.notificationSettings, remindDaysBefore: parseInt(e.target.value) })}
            >
              {[1, 2, 3, 5, 7, 14].map(d => <option key={d} value={d}>{d} days</option>)}
            </select>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Push Notifications</span>
            <button 
              onClick={() => onUpdateSettings({ ...data.notificationSettings, enablePush: !data.notificationSettings.enablePush })}
              className={`w-12 h-6 rounded-full transition-all relative ${data.notificationSettings.enablePush ? 'bg-indigo-500' : 'bg-slate-200'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${data.notificationSettings.enablePush ? 'left-7' : 'left-1'}`}></div>
            </button>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Email Alerts</span>
            <button 
              onClick={() => onUpdateSettings({ ...data.notificationSettings, enableEmail: !data.notificationSettings.enableEmail })}
              className={`w-12 h-6 rounded-full transition-all relative ${data.notificationSettings.enableEmail ? 'bg-indigo-500' : 'bg-slate-200'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${data.notificationSettings.enableEmail ? 'left-7' : 'left-1'}`}></div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Settings;
