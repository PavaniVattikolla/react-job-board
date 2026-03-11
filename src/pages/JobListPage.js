import React, { useEffect, useState } from 'react';
import jobsData from '../data/mock-data.json';
import JobList from '../components/JobList';
import FiltersPanel from '../components/FiltersPanel';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import ViewToggle from '../components/ViewToggle';

const PAGE_SIZE = 10;

function JobListPage() {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({
    jobType: '',
    skills: [],
    salaryRange: [0, Infinity],
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    // In a real app you'd fetch, here we just load the JSON
    setJobs(jobsData.jobs);
  }, []);

  // filter logic
  const filtered = jobs.filter((job) => {
    if (filters.jobType && job.jobType !== filters.jobType) return false;
    if (filters.skills.length > 0) {
      for (let skill of filters.skills) {
        if (!job.skills.includes(skill)) return false;
      }
    }
    if (job.salary < filters.salaryRange[0] || job.salary > filters.salaryRange[1]) return false;
    if (searchTerm) {
      const text = searchTerm.toLowerCase();
      if (!job.title.toLowerCase().includes(text) && !getCompanyName(job.companyId).toLowerCase().includes(text))
        return false;
    }
    return true;
  });

  function getCompanyName(id) {
    const c = jobsData.companies.find((co) => co.id === id);
    return c ? c.name : '';
  }

  let sorted = [...filtered];
  if (sortOrder === 'salary-desc') {
    sorted.sort((a, b) => b.salary - a.salary);
  }

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const paged = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleClearFilters = () => {
    setFilters({ jobType: '', skills: [], salaryRange: [0, Infinity] });
    setSearchTerm('');
  };

  return (
    <div>
      <h1>Job Board</h1>
      <ViewToggle viewMode={viewMode} setViewMode={setViewMode} />
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <FiltersPanel
        filters={filters}
        setFilters={setFilters}
        clearFilters={handleClearFilters}
        jobs={jobs}
      />
      <button data-testid="sort-salary-desc" onClick={() => setSortOrder('salary-desc')}>
        Sort by salary (high to low)
      </button>
      <JobList jobs={paged} viewMode={viewMode} getCompanyName={getCompanyName} />
      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}

export default JobListPage;
