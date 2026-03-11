import React, { useState, useEffect } from 'react';

function FiltersPanel({ filters, setFilters, clearFilters, jobs }) {
  // start local state from provided filters so there is no jump when clearing
  const [salaryMin, setSalaryMin] = useState(filters.salaryRange[0] || 0);
  const [salaryMax, setSalaryMax] = useState(
    filters.salaryRange[1] === Infinity ? '' : filters.salaryRange[1] || ''
  );
  const [allSkills, setAllSkills] = useState([]);

  useEffect(() => {
    const skills = Array.from(new Set(jobs.flatMap((j) => j.skills)));
    setAllSkills(skills);
  }, [jobs]);

  // keep local salary fields in sync if filters reset externally
  useEffect(() => {
    setSalaryMin(filters.salaryRange[0] || 0);
    setSalaryMax(
      filters.salaryRange[1] === Infinity ? '' : filters.salaryRange[1] || ''
    );
  }, [filters.salaryRange]);

  const handleJobTypeChange = (e) => {
    setFilters((f) => ({ ...f, jobType: e.target.value }));
  };

  const handleSkillChange = (e) => {
    const options = Array.from(e.target.options);
    const selected = options.filter((o) => o.selected).map((o) => o.value);
    setFilters((f) => ({ ...f, skills: selected }));
  };

  useEffect(() => {
    const min = salaryMin || 0;
    const max = salaryMax === '' ? Infinity : salaryMax;
    setFilters((f) => ({ ...f, salaryRange: [min, max] }));
  }, [salaryMin, salaryMax, setFilters]);

  const countActive = () => {
    let count = 0;
    if (filters.jobType) count++;
    if (filters.skills.length) count++;
    if (
      filters.salaryRange[0] > 0 ||
      filters.salaryRange[1] < Infinity
    )
      count++;
    return count;
  };

  return (
    <div className="filters-panel">
      <h2>
        Filters {countActive() > 0 && <span>({countActive()})</span>}
      </h2>
      <div>
        <label>
          <input
            type="radio"
            name="jobType"
            value="Remote"
            checked={filters.jobType === 'Remote'}
            onChange={handleJobTypeChange}
            data-testid="filter-job-type-remote"
          />
          Remote
        </label>
        <label>
          <input
            type="radio"
            name="jobType"
            value="Hybrid"
            checked={filters.jobType === 'Hybrid'}
            onChange={handleJobTypeChange}
            data-testid="filter-job-type-hybrid"
          />
          Hybrid
        </label>
        <label>
          <input
            type="radio"
            name="jobType"
            value="Onsite"
            checked={filters.jobType === 'Onsite'}
            onChange={handleJobTypeChange}
            data-testid="filter-job-type-onsite"
          />
          Onsite
        </label>
      </div>

      <div>
        <label>Skills:</label>
        <select
          multiple
          data-testid="filter-skills"
          value={filters.skills}
          onChange={handleSkillChange}
        >
          {allSkills.map((skill) => (
            <option key={skill} value={skill}>
              {skill}
            </option>
          ))}
        </select>
      </div>

      <div data-testid="filter-salary-slider">
        <label>Salary Min:</label>
        <input
          type="number"
          value={salaryMin}
          onChange={(e) => setSalaryMin(Number(e.target.value))}
          placeholder="0"
        />
        <label>Salary Max:</label>
        <input
          type="number"
          value={salaryMax}
          onChange={(e) =>
            setSalaryMax(e.target.value === '' ? '' : Number(e.target.value))
          }
          placeholder=""
        />
      </div>

      <button data-testid="clear-filters-btn" onClick={clearFilters}>
        Clear All Filters
      </button>
    </div>
  );
}

export default FiltersPanel;
