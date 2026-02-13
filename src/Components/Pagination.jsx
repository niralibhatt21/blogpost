import React, { useContext } from "react";
import ModeContext from "../context/modeContext";
import "./Pagination.css";

const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPrev, 
  onNext, 
  handlePostPerPageChange, 
  postPerPage 
}) => {
  const ctx = useContext(ModeContext);

  return (
    <div className={`pagination-container ${ctx.mode === 'dark' ? 'pagination-dark' : 'pagination-light'}`}>
      <div className="pagination-wrapper">
        <select 
          className="pagination-select"
          onChange={(e) => handlePostPerPageChange(Number(e.target.value))} 
          value={postPerPage}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>

        <button 
          className="pagination-btn btn-prev" 
          onClick={onPrev}
          disabled={currentPage === 1}
        >
          PREV
        </button>

        <span className="pagination-info">
          Page {currentPage} of {totalPages}
        </span>

        <button 
          className="pagination-btn btn-next" 
          onClick={onNext}
          disabled={currentPage === totalPages || totalPages === 0} 
        >
          NEXT
        </button>
      </div>
    </div>
  );
};

export default Pagination;