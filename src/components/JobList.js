import React from 'react';
import JobCard from './JobCard';

function JobList({ jobs, viewMode, getCompanyName }) {
  return (
    <div data-testid="job-list-container" data-view-mode={viewMode} className={viewMode === 'grid' ? 'grid-view' : 'list-view'}>
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} companyName={getCompanyName(job.companyId)} />
      ))}
    </div>
  );
}

export default JobList;
