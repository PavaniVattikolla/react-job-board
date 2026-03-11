import React, { useState, useEffect } from 'react';

function JobCard({ job, companyName }) {
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem('bookmarkedJobs');
    if (stored) {
      try {
        const arr = JSON.parse(stored);
        setBookmarked(arr.includes(job.id));
      } catch {}
    }
  }, [job.id]);

  const toggleBookmark = () => {
    const stored = window.localStorage.getItem('bookmarkedJobs');
    let arr = [];
    if (stored) {
      try {
        arr = JSON.parse(stored);
      } catch {}
    }
    if (arr.includes(job.id)) {
      arr = arr.filter((id) => id !== job.id);
      setBookmarked(false);
    } else {
      arr.push(job.id);
      setBookmarked(true);
    }
    window.localStorage.setItem('bookmarkedJobs', JSON.stringify(arr));
  };

  return (
    <div data-testid={`job-card-${job.id}`} className="job-card">
      <h3>{job.title}</h3>
      <p>{companyName}</p>
      <p>{job.location}</p>
      <p data-testid="job-salary">${job.salary.toLocaleString()}</p>
      <p>Skills: {job.skills.join(', ')}</p>
      <button
        data-testid={`bookmark-btn-${job.id}`}
        data-bookmarked={bookmarked ? 'true' : 'false'}
        onClick={toggleBookmark}
      >
        {bookmarked ? '★' : '☆'}
      </button>
    </div>
  );
}

export default JobCard;
