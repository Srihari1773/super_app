import React from "react";
import { X, Star, Clock } from "lucide-react";

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="modal-left">
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="modal-poster"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=300&auto=format&fit=crop";
            }}
          />
        </div>

        <div className="modal-right">
          <h2 className="modal-movie-title">{movie.Title}</h2>
          
          <div className="modal-meta-row">
            <span className="modal-badge">{movie.Year}</span>
            {movie.imdbRating && (
              <div className="modal-meta-text" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <Star size={16} fill="#E7C021" stroke="#E7C021" />
                <span>{movie.imdbRating}</span>
              </div>
            )}
            {movie.Runtime && (
              <div className="modal-meta-text" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <Clock size={16} />
                <span>{movie.Runtime}</span>
              </div>
            )}
          </div>

          {movie.Genre && (
            <div className="modal-section">
              <span className="modal-section-title">Genre</span>
              <div className="modal-meta-row" style={{ marginTop: "4px" }}>
                {movie.Genre.split(",").map((g) => (
                  <span key={g} className="modal-badge" style={{ backgroundColor: "rgba(255, 255, 255, 0.05)", color: "#FFFFFF" }}>
                    {g.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          {movie.Plot && (
            <div className="modal-section">
              <span className="modal-section-title">Plot Summary</span>
              <p className="modal-plot">{movie.Plot}</p>
            </div>
          )}

          {movie.Actors && (
            <div className="modal-section">
              <span className="modal-section-title">Cast Members</span>
              <span className="modal-section-content">{movie.Actors}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
