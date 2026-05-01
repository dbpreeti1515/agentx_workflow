import React from 'react';

const LeadTable = ({ leads }) => {
  return (
    <div className="lead-table-container">
      <table className="lead-table">
        <thead>
          <tr>
            <th>Company Name</th>
            <th>Website</th>
            <th>Size</th>
            <th>ICP Fit</th>
            <th>Score</th>
            <th>Matched Criteria</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead, index) => (
            <tr key={index} className={`fit-${lead.icpFit.toLowerCase()}`}>
              <td>{lead.name}</td>
              <td><a href={lead.website} target="_blank" rel="noopener noreferrer">{lead.website}</a></td>
              <td>{lead.employeeCount}</td>
              <td>
                <span className={`badge badge-${lead.icpFit.toLowerCase()}`}>
                  {lead.icpFit}
                </span>
              </td>
              <td>{lead.icpScore}/6</td>
              <td>
                <div className="criteria-list">
                  {lead.criteriaMatched.map((c, i) => (
                    <span key={i} className="criteria-tag">{c}</span>
                  ))}
                </div>
              </td>
            </tr>
          ))}
          {leads.length === 0 && (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>
                No leads found yet. Start the pipeline to begin.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LeadTable;
