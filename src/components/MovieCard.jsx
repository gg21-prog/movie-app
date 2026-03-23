import "../css/MovieCard.css";
import { useMovieContext } from "../contexts/MovieContext";

function getRatingColor(rating) {
  if (rating >= 7) return "#27ae60";
  if (rating >= 5) return "#f39c12";
  return "#e74c3c";
}

function MovieCard({ movie }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(movie.id);

  function onFavoriteClick(e) {
    e.preventDefault();
    if (favorite) removeFromFavorites(movie.id);
    else addToFavorites(movie);
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="movie-overlay">
          <button
            className={`favorite-btn ${favorite ? "active" : ""}`}
            onClick={onFavoriteClick}
          >
            ❤️
          </button>
          {movie.overview && (
            <p className="movie-overview">{movie.overview}</p>
          )}
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <div className="movie-meta">
          <span className="movie-year">{movie.release_date?.split("-")[0]}</span>
          {movie.vote_average > 0 && (
            <span
              className="movie-rating"
              style={{ color: getRatingColor(movie.vote_average) }}
            >
              ★ {movie.vote_average.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
