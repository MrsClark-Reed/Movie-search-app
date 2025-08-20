import React, { useEffect, useState } from "react";
import "./movies.css";
import Titles from "./titles.jsx";
import StarFilter from "./StarFilter.jsx";
import SortControls from "./SortControls.jsx";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function Movies() {
  const [movies, setMovies] = useState([]);
  const [ratingFilter, setRatingFilter] = useState(null);
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
      );
      const data = await res.json();
      setMovies(data.results);
    } catch (err) {
      console.error("Error fetching movies", err);
    }
  };

  // Apply filters
  let filteredMovies = movies;
  if (ratingFilter) {
    filteredMovies = filteredMovies.filter(
      (m) => Math.round(m.vote_average / 2) === ratingFilter
    );
  }

  // Apply sorting
  if (sortBy === "date") {
    filteredMovies = [...filteredMovies].sort((a, b) => {
      const dateA = new Date(a.release_date);
      const dateB = new Date(b.release_date);
      return order === "asc" ? dateA - dateB : dateB - dateA;
    });
  } else if (sortBy === "rating") {
    filteredMovies = [...filteredMovies].sort((a, b) =>
      order === "asc" ? a.vote_average - b.vote_average : b.vote_average - a.vote_average
    );
  }

  return (
    <section className="movies_list">
      <header className="movieheader">
        <h2 className="center_ele movies_h2">Popular New Releases</h2>
        <StarFilter ratingFilter={ratingFilter} setRatingFilter={setRatingFilter} />
        <SortControls sortBy={sortBy} setSortBy={setSortBy} order={order} setOrder={setOrder} />
      </header>

      <div className="movie_titles">
        {filteredMovies.map((movie) => (
          <Titles key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

export default Movies;