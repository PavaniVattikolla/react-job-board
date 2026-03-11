import React from 'react';

function Pagination({ page, totalPages, setPage }) {
  return (
    <div data-testid="pagination-controls">
      <button
        data-testid="pagination-prev"
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        disabled={page === 1}
      >
        Prev
      </button>
      <span>
        {page} / {totalPages}
      </span>
      <button
        data-testid="pagination-next"
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;