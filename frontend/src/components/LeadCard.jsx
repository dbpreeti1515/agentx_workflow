import React from 'react';

const badgeStyles = {
  Debt: 'bg-blue-50 text-[#2563EB] ring-blue-100',
  Credit: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  Legal: 'bg-violet-50 text-violet-700 ring-violet-100',
};

const fitStyles = {
  High: 'bg-emerald-50 text-emerald-700',
  Medium: 'bg-amber-50 text-amber-700',
  Low: 'bg-gray-100 text-gray-600',
};

const getIndustryTag = (service) => {
  if (/legal/i.test(service)) return 'Legal';
  if (/credit/i.test(service)) return 'Credit';
  return 'Debt';
};

const IconLink = ({ href, title, disabled, children }) => {
  if (disabled) {
    return (
      <span title={title} className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-300">
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      title={title}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-[#6B7280] transition hover:border-blue-100 hover:bg-blue-50 hover:text-[#2563EB]"
    >
      {children}
    </a>
  );
};

const LeadCard = ({ lead, isSaved, onSave }) => {
  const industryTag = getIndustryTag(lead.service);
  const hasEmail = Boolean(lead.email);

  return (
    <article className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold leading-6 text-[#111827]">{lead.name}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${badgeStyles[industryTag]}`}>
              {industryTag}
            </span>
            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${fitStyles[lead.icpFit]}`}>
              {lead.icpFit} fit
            </span>
          </div>
        </div>
        <span className="shrink-0 rounded-lg bg-gray-50 px-2.5 py-1 text-xs font-semibold text-[#6B7280]">
          {lead.size}
        </span>
      </div>

      <div className="space-y-2 text-sm text-[#6B7280]">
        <div className="flex items-center gap-2">
          <svg width="16" height="16" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19.5 10.5c0 7-7.5 10-7.5 10s-7.5-3-7.5-10a7.5 7.5 0 1115 0z" />
          </svg>
          <span>{lead.location}, {lead.country}</span>
        </div>
        <div className="flex items-center gap-2">
          <svg width="16" height="16" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4.75 6.75h14.5M4.75 12h14.5M4.75 17.25h14.5" />
          </svg>
          <span>{lead.sourceUrls.length} verification sources</span>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-gray-100 bg-[#F9FAFB] p-4">
        <p className="text-sm font-bold text-[#111827]">{lead.contactName}</p>
        <p className="mt-1 text-sm text-[#6B7280]">{lead.role}</p>
        <div className="mt-4 flex items-center gap-2">
          <IconLink href={lead.linkedin} title="Open LinkedIn company profile">
            <svg width="16" height="16" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.27c-.97 0-1.75-.79-1.75-1.76s.78-1.76 1.75-1.76 1.75.79 1.75 1.76-.78 1.76-1.75 1.76zm13.5 12.27h-3v-5.6c0-3.37-4-3.11-4 0v5.6h-3v-11h3v1.77c1.4-2.59 7-2.78 7 2.47v6.76z" />
            </svg>
          </IconLink>
          <IconLink href={`mailto:${lead.email}`} title={hasEmail ? 'Send verified email' : 'Verified email unavailable'} disabled={!hasEmail}>
            <svg width="16" height="16" className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4.75 7.75l7.25 5 7.25-5M6.5 19.25h11a1.75 1.75 0 001.75-1.75v-11a1.75 1.75 0 00-1.75-1.75h-11A1.75 1.75 0 004.75 6.5v11a1.75 1.75 0 001.75 1.75z" />
            </svg>
          </IconLink>
          <span className="ml-1 text-xs font-semibold text-[#6B7280]">{lead.emailStatus}</span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {lead.criteriaMatched.map((criterion) => (
          <span key={criterion} className="rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-[#6B7280] ring-1 ring-gray-100">
            {criterion}
          </span>
        ))}
      </div>

      <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
        <a
          href={lead.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-200 bg-white px-3 text-sm font-semibold text-[#111827] transition hover:bg-gray-50"
        >
          View Website
        </a>
        <button
          type="button"
          onClick={onSave}
          className={`inline-flex h-10 items-center justify-center rounded-lg px-3 text-sm font-semibold transition ${isSaved ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-[#2563EB] text-white hover:bg-blue-700'}`}
        >
          {isSaved ? 'Saved' : 'Save Lead'}
        </button>
      </div>
    </article>
  );
};

export default LeadCard;
