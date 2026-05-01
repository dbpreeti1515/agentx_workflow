import React from 'react';

const countries = ['Belgium', 'Netherlands', 'France', 'Germany', 'Luxembourg', 'All'];
const sizes = ['All', '10-20', '10-50', '50-100', '100-150', '150-200'];

const Header = ({ filters, setFilters, onGenerate, isLoading }) => {
  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm">
              <svg width="20" height="20" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12.75l2 2 4-4M7.5 4.75h9A2.75 2.75 0 0119.25 7.5v9a2.75 2.75 0 01-2.75 2.75h-9a2.75 2.75 0 01-2.75-2.75v-9A2.75 2.75 0 017.5 4.75z" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight text-[#111827]">AgentX Lead</p>
              <p className="text-xs font-medium text-[#6B7280]">Verified B2B prospecting</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 xl:min-w-[820px]">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-[#6B7280]">Country</span>
              <select
                value={filters.country}
                onChange={(event) => updateFilter('country', event.target.value)}
                className="h-10 w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-3 text-sm font-medium text-[#111827] outline-none transition focus:border-[#2563EB] focus:bg-white focus:ring-4 focus:ring-blue-100"
              >
                {countries.map((country) => (
                  <option key={country} value={country}>{country === 'All' ? 'All countries' : country}</option>
                ))}
              </select>
            </label>

            <label className="block lg:col-span-2">
              <span className="mb-1 block text-xs font-semibold text-[#6B7280]">Industry</span>
              <input
                type="text"
                value={filters.industry}
                onChange={(event) => updateFilter('industry', event.target.value)}
                placeholder="Debt, credit, legal..."
                className="h-10 w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-3 text-sm font-medium text-[#111827] outline-none transition placeholder:text-gray-400 focus:border-[#2563EB] focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-[#6B7280]">Company size</span>
              <select
                value={filters.size}
                onChange={(event) => updateFilter('size', event.target.value)}
                className="h-10 w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-3 text-sm font-medium text-[#111827] outline-none transition focus:border-[#2563EB] focus:bg-white focus:ring-4 focus:ring-blue-100"
              >
                {sizes.map((size) => (
                  <option key={size} value={size}>{size === 'All' ? 'Any size' : `${size} employees`}</option>
                ))}
              </select>
            </label>

            <div className="flex items-end">
              <button
                type="button"
                onClick={onGenerate}
                disabled={isLoading}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-70"
              >
                {isLoading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
                Generate Leads
              </button>
            </div>
          </div>
        </div>

        <label className="mt-4 flex w-fit items-center gap-2 rounded-lg border border-gray-200 bg-[#F9FAFB] px-3 py-2 text-sm font-medium text-[#111827]">
          <input
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={(event) => updateFilter('verifiedOnly', event.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-[#2563EB] focus:ring-[#2563EB]"
          />
          Verified companies only
        </label>
      </div>
    </header>
  );
};

export default Header;
