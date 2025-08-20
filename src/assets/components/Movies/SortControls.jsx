import React from "react";

function SortControls({ sortBy, setSortBy, order, setOrder }) {
  return (
    <div className="movie_sorting_wrapper">
      <select className="movie_sorting" onChange={(e) => setSortBy(e.target.value)}>
        <option value="">Sort By</option>
        <option value="date">Date</option>
        <option value="rating">Rating</option>
      </select>

      <select className="movie_sorting" onChange={(e) => setOrder(e.target.value)}>
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>
    </div>
  );
}

export default SortControls;