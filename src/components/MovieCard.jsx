import React, { useState } from 'react';
import '../styles/MovieCard.css';

const MovieCard = ({ movie }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`movie-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={movie.image} alt={movie.title} className="movie-image" />
      
      {isHovered && (
        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>
          <div className="movie-meta">
            <span className="rating">⭐ {movie.rating}</span>
            <span className="year">{movie.year}</span>
          </div>
          <div className="movie-actions">
            <button className="action-btn play-btn" title="Play">▶</button>
            <button className="action-btn like-btn" title="Add to My List">♥</button>
            <button className="action-btn share-btn" title="Share">↗</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
