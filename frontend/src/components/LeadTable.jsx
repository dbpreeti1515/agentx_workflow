import React from 'react';

const getIndustryTag = (service) => {
  if (/legal/i.test(service)) return 'Legal';
  if (/credit/i.test(service)) return 'Credit';
  return 'Debt';
};

const LeadTable = ({ leads }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-[1040px] w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              {['Company', 'Size', 'Industry', 'Contact', 'Role', 'LinkedIn', 'Email', 'Website'].map((heading) => (
                <th key={heading} className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-[#6B7280]">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {leads.map((lead) => (
              <tr key={lead.id} className="transition hover:bg-gray-50">
                <td className="px-5 py-4">
                  <div>
                    <p className="text-sm font-bold text-[#111827]">{lead.name}</p>
                    <p className="mt-1 text-xs text-[#6B7280]">{lead.location}, {lead.country}</p>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm font-medium text-[#6B7280]">{lead.size}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#2563EB]">
                    {getIndustryTag(lead.service)}
                  </span>
                </td>
                <td className="px-5 py-4 text-sm font-semibold text-[#111827]">{lead.contactName}</td>
                <td className="px-5 py-4 text-sm text-[#6B7280]">{lead.role}</td>
                <td className="px-5 py-4">
                  <a href={lead.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#6B7280] transition hover:bg-blue-50 hover:text-[#2563EB]" title="Open LinkedIn">
                    <svg width="16" height="16" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.27c-.97 0-1.75-.79-1.75-1.76s.78-1.76 1.75-1.76 1.75.79 1.75 1.76-.78 1.76-1.75 1.76zm13.5 12.27h-3v-5.6c0-3.37-4-3.11-4 0v5.6h-3v-11h3v1.77c1.4-2.59 7-2.78 7 2.47v6.76z" />
                    </svg>
                  </a>
                </td>
                <td className="px-5 py-4">
                  {lead.email ? (
                    <a href={`mailto:${lead.email}`} className="text-sm font-semibold text-[#2563EB] hover:underline">{lead.email}</a>
                  ) : (
                    <span className="rounded-md bg-gray-100 px-2 py-1 text-xs font-semibold text-[#6B7280]">Unavailable</span>
                  )}
                </td>
                <td className="px-5 py-4">
                  <a href={lead.website} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#2563EB] hover:underline">
                    View site
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadTable;
