import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import JobListPage from './pages/JobListPage';
import TrackerPage from './pages/TrackerPage';
import './App.css';

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Jobs</Link> | <Link to="/tracker">Tracker</Link>
      </nav>
      <Routes>
        <Route path="/" element={<JobListPage />} />
        <Route path="/tracker" element={<TrackerPage />} />
      </Routes>
    </Router>
  );
}

export default App;
