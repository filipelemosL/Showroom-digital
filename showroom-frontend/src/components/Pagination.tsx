import React from 'react';
import '../styles/Pagination.css';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const prev = () => onPageChange?.(Math.max(1, currentPage - 1));
  const next = () => onPageChange?.(Math.min(totalPages, currentPage + 1));

  return (
    <div className="pagination" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <button onClick={prev} disabled={currentPage <= 1}>Prev</button>
      <span>
        {currentPage} / {totalPages}
      </span>
      <button onClick={next} disabled={currentPage >= totalPages}>Next</button>
    </div>
  );
};

export default Pagination;
