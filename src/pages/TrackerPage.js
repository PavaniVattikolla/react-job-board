import React, { useEffect, useState } from 'react';
import jobsData from '../data/mock-data.json';
import JobList from '../components/JobList';
import ViewToggle from '../components/ViewToggle';

function TrackerPage() {
  const [bookmarked, setBookmarked] = useState([]);
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    const stored = window.localStorage.getItem('bookmarkedJobs');
    if (stored) {
      try {
        setBookmarked(JSON.parse(stored));
      } catch {}
    }
  }, []);

  const jobs = jobsData.jobs.filter((job) => bookmarked.includes(job.id));

  const getCompanyName = (id) => {
    const c = jobsData.companies.find((co) => co.id === id);
    return c ? c.name : '';
  };

  return (
    <div>
      <h1>Application Tracker</h1>
      <ViewToggle viewMode={viewMode} setViewMode={setViewMode} />
      <JobList jobs={jobs} viewMode={viewMode} getCompanyName={getCompanyName} />
    </div>
  );
}

export default TrackerPage;
