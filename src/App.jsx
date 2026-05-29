import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import Footer from './components/Footer';
import { useMovies } from './hooks/useMovies';
import { getPopularMovies, getTrendingMovies, getTopRatedMovies } from './services/tmdbApi';
import { movies as fallbackPopular, trendingMovies as fallbackTrending, topRated as fallbackTopRated } from './data/movies';
import './styles/index.css';
import './App.css';

function App() {
  const { data: popularMovies, loading: popularLoading, error: popularError } = useMovies(getPopularMovies);
  const { data: trendingMovies, loading: trendingLoading, error: trendingError } = useMovies(getTrendingMovies);
  const { data: topRatedMovies, loading: topRatedLoading, error: topRatedError } = useMovies(getTopRatedMovies);

  // Use fallback data if API fails or not configured
  const popular = popularMovies.length > 0 ? popularMovies : fallbackPopular;
  const trending = trendingMovies.length > 0 ? trendingMovies : fallbackTrending;
  const topRated = topRatedMovies.length > 0 ? topRatedMovies : fallbackTopRated;

  return (
    <div className="app">
      <Header />
      <Hero />
      {popularError && <div className="error-banner">⚠️ Note: Using fallback data. Configure TMDB API in .env file</div>}
      <MovieRow title="Popular Now" movies={popular} loading={popularLoading} />
      <MovieRow title="Trending Now" movies={trending} loading={trendingLoading} />
      <MovieRow title="Top Rated" movies={topRated} loading={topRatedLoading} />
      <Footer />
    </div>
  );
}

export default App;
