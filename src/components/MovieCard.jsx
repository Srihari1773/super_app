import React from "react";

const MovieCard = ({ movie, onClick }) => {
  return (
    <div className="movie-card" onClick={onClick}>
      <img
        src={movie.Poster}
        alt={movie.Title}
        className="movie-poster"
        onError={(e) => {
          e.target.src = "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=300&auto=format&fit=crop";
        }}
      />
      <div className="movie-info">
        <div className="movie-title">{movie.Title}</div>
        <div className="movie-year">{movie.Year}</div>
      </div>
    </div>
  );
};

export default MovieCard;
