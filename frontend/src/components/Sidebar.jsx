import React from 'react';

const Sidebar = ({ filters, setFilters }) => {
  const industries = ['All', 'Debt Collection', 'Credit Management', 'Legal Recovery', 'Debt Recovery', 'Credit Information'];
  const countries = ['All', 'Belgium'];

  const handleSizeChange = (e) => {
    setFilters(prev => ({ ...prev, size: [0, parseInt(e.target.value)] }));
  };

  return (
    <aside className="h-full bg-white border-r border-slate-200 flex flex-col shadow-sm">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">AgentX<span className="text-blue-600">Pro</span></span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Country Filter */}
        <div className="space-y-3">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.1em]">Target Geography</label>
          <div className="relative">
            <select 
              className="input-field appearance-none pr-10"
              value={filters.country}
              onChange={(e) => setFilters(prev => ({ ...prev, country: e.target.value }))}
            >
              {countries.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

        {/* Industry Filter */}
        <div className="space-y-3">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.1em]">Vertical Focus</label>
          <div className="relative">
            <select 
              className="input-field appearance-none pr-10"
              value={filters.industry}
              onChange={(e) => setFilters(prev => ({ ...prev, industry: e.target.value }))}
            >
              {industries.map(i => <option key={i} value={i}>{i}</option>)}
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

        {/* Employee Size Range */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.1em]">Company Size</label>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
              {filters.size[0]}-{filters.size[1]}
            </span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="200" 
            step="10"
            value={filters.size[1]}
            onChange={handleSizeChange}
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-medium">
            <span>0</span>
            <span>100</span>
            <span>200+</span>
          </div>
        </div>

        {/* Verification Status */}
        <div className="pt-6 border-t border-slate-100 space-y-4">
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-sm font-medium text-slate-700">Verified Only</span>
            <div className="relative inline-flex h-5 w-9 items-center rounded-full bg-blue-600">
              <span className="inline-block h-3 w-3 translate-x-5 transform rounded-full bg-white transition" />
            </div>
          </div>
          <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100">
            <p className="text-[11px] leading-relaxed text-blue-600/80 italic">
              "Data is double-verified via trade registries and LinkedIn API simulation."
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-slate-100">
        <button className="w-full py-2.5 px-4 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          Request Custom Lead
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
