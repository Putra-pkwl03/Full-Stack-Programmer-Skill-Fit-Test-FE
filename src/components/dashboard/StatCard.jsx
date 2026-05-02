import React from 'react';

const StatCard = ({ title, value, subValue, icon: Icon, colorClass, iconColor }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-5 transition-transform hover:scale-[1.02]">
    <div className={`p-4 rounded-2xl ${colorClass}`}>
      <Icon className={iconColor} size={28} />
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
      <div className="flex items-baseline gap-2">
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        {subValue && <span className="text-xs font-bold text-emerald-500">{subValue}</span>}
      </div>
    </div>
  </div>
);

export default StatCard;