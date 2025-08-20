import React from "react";

function StarFilter({ ratingFilter, setRatingFilter }) {
  const stars = [2, 3, 4, 5];

  return (
    <ul className="center_ele movies_filter">
      {stars.map((star) => (
        <li
          key={star}
          className="movie_filter_item"
          onClick={() => setRatingFilter(star)}
        >
          {star}★
        </li>
      ))}
      <li className="movie_filter_item" onClick={() => setRatingFilter(null)}>
        All
      </li>
    </ul>
  );
}

export default StarFilter;