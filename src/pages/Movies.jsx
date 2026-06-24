import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import { searchMovieByGenre } from "../services/apiServices";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";

const Movies = () => {
  const categories = useStore((state) => state.categories);
  const navigate = useNavigate();

  const [movieData, setMovieData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const avatarUrl = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop";

  useEffect(() => {
    const loadAllMovies = async () => {
      try {
        setLoading(true);
        const dataMap = {};
        for (const cat of categories) {
          const list = await searchMovieByGenre(cat);
          dataMap[cat] = list;
        }
        setMovieData(dataMap);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load movies data:", err);
        setError("Unable to load movie recommendations. Please try again later.");
        setLoading(false);
      }
    };

    if (categories && categories.length > 0) {
      loadAllMovies();
    }
  }, [categories]);

  const handleAvatarClick = () => {
    navigate("/dashboard");
  };

  return (
    <div className="movies-container">
      <header className="movies-header">
        <h1 className="movies-logo" style={{ cursor: "pointer" }} onClick={() => navigate("/dashboard")}>
          Super app
        </h1>
        <img
          src={avatarUrl}
          alt="User Profile"
          className="movies-avatar"
          onClick={handleAvatarClick}
          title="Back to Dashboard"
        />
      </header>

      <div className="movies-content-title">
        Entertainment according to your choice
      </div>

      {loading ? (
        <div className="loading-spinner">
          <span>Loading recommendations...</span>
        </div>
      ) : error ? (
        <div className="error-container">
          <span>{error}</span>
        </div>
      ) : (
        <div className="genres-list">
          {categories.map((cat) => {
            const list = movieData[cat] || [];
            return (
              <div key={cat} className="genre-section">
                <h2 className="genre-title">{cat}</h2>
                <div className="movies-row">
                  {list.map((movie) => (
                    <MovieCard
                      key={movie.imdbID}
                      movie={movie}
                      onClick={() => setSelectedMovie(movie)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
};

export default Movies;
