import React, { useState, useEffect } from 'react';
import { getPopularMovies } from '../services/tmdbApi';
import '../styles/Hero.css';

const Hero = () => {
  const [featuredMovie, setFeaturedMovie] = useState(null);

  useEffect(() => {
    const fetchFeaturedMovie = async () => {
      try {
        const movies = await getPopularMovies();
        if (movies.length > 0) {
          setFeaturedMovie(movies[0]);
        }
      } catch (error) {
        console.error('Error fetching featured movie:', error);
      }
    };

    fetchFeaturedMovie();
  }, []);

  if (!featuredMovie) {
    return <div className="hero loading">Loading...</div>;
  }

  return (
    <div className="hero">
      <div className="hero-content">
        <h1 className="hero-title">{featuredMovie.title}</h1>
        <p className="hero-description">
          {featuredMovie.description}
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary">▶ Play</button>
          <button className="btn btn-secondary">ℹ️ More Info</button>
        </div>
      </div>
      <div className="hero-overlay"></div>
      {featuredMovie.backdropImage && (
        <img
          src={featuredMovie.backdropImage}
          alt={featuredMovie.title}
          className="hero-image"
        />
      )}
    </div>
  );
};

export default Hero;
