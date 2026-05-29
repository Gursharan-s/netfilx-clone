import React, { useRef, useState } from 'react';
import MovieCard from './MovieCard';
import '../styles/MovieRow.css';

const MovieRow = ({ title, movies, loading }) => {
  const rowRef = useRef(null);
  const [canScroll, setCanScroll] = useState({
    left: false,
    right: true,
  });

  const handleScroll = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setCanScroll({
        left: scrollLeft > 0,
        right: scrollLeft < scrollWidth - clientWidth - 10,
      });
    }
  };

  const scroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = 300;
      const currentScroll = rowRef.current.scrollLeft;
      rowRef.current.scrollLeft =
        direction === 'left'
          ? currentScroll - scrollAmount
          : currentScroll + scrollAmount;
      setTimeout(handleScroll, 300);
    }
  };

  return (
    <div className="movie-row">
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        {canScroll.left && (
          <button
            className="scroll-btn scroll-btn-left"
            onClick={() => scroll('left')}
          >
            ❮
          </button>
        )}
        
        <div
          className="movie-row-scrollable"
          ref={rowRef}
          onScroll={handleScroll}
        >
          {loading ? (
            <div className="loading-skeleton">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton-card"></div>
              ))}
            </div>
          ) : (
            movies.map((movie) => (
              <div key={movie.id} className="movie-card-wrapper">
                <MovieCard movie={movie} />
              </div>
            ))
          )}
        </div>

        {canScroll.right && (
          <button
            className="scroll-btn scroll-btn-right"
            onClick={() => scroll('right')}
          >
            ❯
          </button>
        )}
      </div>
    </div>
  );
};

export default MovieRow;
