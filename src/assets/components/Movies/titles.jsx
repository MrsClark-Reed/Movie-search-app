import React from 'react'
import PropTypes from 'prop-types'
import './titles.css'
import { FaStar } from 'react-icons/fa' 

function Titles({ movie }) {
  return (
    <div className="movie_title">
      <div className="poster_wrapper">
        <a 
          href={`https://www.themoviedb.org/movie/${movie.id}`} 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <img 
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
            className="movie-image" 
            alt={movie.original_title} 
          />
        </a>
      </div>

      {/* Release date outside poster, above rating */}
      <p className="movie_date">
        Release Date: {movie.release_date || "Unknown"}
      </p>

      <div className="movie_rating">
        {Array.from({ length: 5 }).map((_, index) => (
          <FaStar
            key={index}
            color={index < Math.round(movie.vote_average / 2) ? "gold" : "lightgray"}
            size={20}
          />
        ))}
      </div>

      <p className="moviedesc">
        {movie.overview ? movie.overview.slice(0,100) + "..." : "No description"}
      </p>
    </div>
  )
}

Titles.propTypes = {
  movie: PropTypes.shape({
    id: PropTypes.number.isRequired,
    poster_path: PropTypes.string,
    original_title: PropTypes.string.isRequired,
    release_date: PropTypes.string,
    vote_average: PropTypes.number,
    overview: PropTypes.string,
  }).isRequired
}

export default Titles

