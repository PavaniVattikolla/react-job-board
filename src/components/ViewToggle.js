import React from 'react';

function ViewToggle({ viewMode, setViewMode }) {
  return (
    <div className="view-toggle">
      <button
        data-testid="grid-view-btn"
        onClick={() => setViewMode('grid')}
      >
        Grid
      </button>
      <button
        data-testid="list-view-btn"
        onClick={() => setViewMode('list')}
      >
        List
      </button>
    </div>
  );
}

export default ViewToggle;