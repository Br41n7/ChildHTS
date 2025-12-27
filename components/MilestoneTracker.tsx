
import React, { useState } from 'react';
import { Milestone } from '../types';

interface MilestoneTrackerProps {
  milestones: Milestone[];
  onToggle: (id: string) => void;
}

const MilestoneTracker: React.FC<MilestoneTrackerProps> = ({ milestones, onToggle }) => {
  const categories = ['All', 'Physical', 'Cognitive', 'Social', 'Language'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = milestones.filter(m => 
    activeCategory === 'All' || m.category.toLowerCase() === activeCategory.toLowerCase()
  );

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Developmental Milestones</h2>
      
      <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              activeCategory === cat ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-500 border border-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map(m => (
          <div 
            key={m.id} 
            onClick={() => onToggle(m.id)}
            className={`p-4 rounded-2xl border transition-all cursor-pointer ${
              m.isAchieved ? 'bg-green-50 border-green-100 shadow-sm' : 'bg-white border-slate-100'
            }`}
          >
            <div className="flex items-start space-x-4">
              <div className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                m.isAchieved ? 'bg-green-500 border-green-500 text-white' : 'border-slate-200 bg-white'
              }`}>
                {m.isAchieved && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    m.category === 'physical' ? 'text-orange-500' :
                    m.category === 'social' ? 'text-pink-500' :
                    m.category === 'cognitive' ? 'text-purple-500' :
                    'text-blue-500'
                  }`}>
                    {m.category} • {m.ageMonth}m
                  </span>
                  {m.achievementDate && (
                    <span className="text-[10px] font-bold text-green-600">Achieved on {new Date(m.achievementDate).toLocaleDateString()}</span>
                  )}
                </div>
                <p className={`text-sm font-medium mt-1 ${m.isAchieved ? 'text-slate-600' : 'text-slate-800'}`}>
                  {m.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MilestoneTracker;
