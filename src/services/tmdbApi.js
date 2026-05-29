const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;

// Endpoints
const ENDPOINTS = {
  POPULAR: '/movie/popular',
  TRENDING: '/trending/movie/week',
  TOP_RATED: '/movie/top_rated',
  SEARCH: '/search/movie',
  DETAILS: '/movie',
};

// Default parameters for all requests
const defaultParams = {
  language: 'en-US',
  page: 1,
};

/**
 * Fetch data from TMDB API
 * @param {string} endpoint - API endpoint
 * @param {object} params - Additional parameters
 * @returns {Promise} - Response data
 */
async function fetchFromTMDB(endpoint, params = {}) {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    throw new Error(
      'TMDB API key not configured. Please add VITE_TMDB_API_KEY to your .env file. Get one at https://www.themoviedb.org/settings/api'
    );
  }

  const url = new URL(`${BASE_URL}${endpoint}`);
  const queryParams = { ...defaultParams, ...params };

  Object.keys(queryParams).forEach((key) =>
    url.searchParams.append(key, queryParams[key])
  );

  try {
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json;charset=utf-8',
      },
    });
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('TMDB API Error:', error);
    throw error;
  }
}

/**
 * Get popular movies
 * @returns {Promise} - Array of popular movies
 */
export async function getPopularMovies(page = 1) {
  const data = await fetchFromTMDB(ENDPOINTS.POPULAR, { page });
  return formatMovies(data.results);
}

/**
 * Get trending movies
 * @returns {Promise} - Array of trending movies
 */
export async function getTrendingMovies(page = 1) {
  const data = await fetchFromTMDB(ENDPOINTS.TRENDING, { page });
  return formatMovies(data.results);
}

/**
 * Get top rated movies
 * @returns {Promise} - Array of top-rated movies
 */
export async function getTopRatedMovies(page = 1) {
  const data = await fetchFromTMDB(ENDPOINTS.TOP_RATED, { page });
  return formatMovies(data.results);
}

/**
 * Search movies by query
 * @param {string} query - Search query
 * @returns {Promise} - Array of search results
 */
export async function searchMovies(query, page = 1) {
  if (!query.trim()) {
    return [];
  }
  const data = await fetchFromTMDB(ENDPOINTS.SEARCH, { query, page });
  return formatMovies(data.results);
}

/**
 * Get movie details
 * @param {number} movieId - Movie ID
 * @returns {Promise} - Movie details
 */
export async function getMovieDetails(movieId) {
  const data = await fetchFromTMDB(`${ENDPOINTS.DETAILS}/${movieId}`);
  return formatMovie(data);
}

/**
 * Format movie data from API response
 * @param {object} movie - Raw movie data from API
 * @returns {object} - Formatted movie object
 */
function formatMovie(movie) {
  return {
    id: movie.id,
    title: movie.title || 'Unknown Title',
    image: movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : 'https://via.placeholder.com/300x450?text=No+Image',
    backdropImage: movie.backdrop_path
      ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
      : null,
    rating: movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A',
    year: movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A',
    description: movie.overview || 'No description available',
    popularity: movie.popularity,
    voteCount: movie.vote_count,
  };
}

/**
 * Format array of movies
 * @param {array} movies - Array of raw movie data
 * @returns {array} - Array of formatted movies
 */
function formatMovies(movies) {
  return movies
    .filter((movie) => movie.poster_path) // Filter out movies without posters
    .slice(0, 20) // Limit to 20 movies
    .map(formatMovie);
}

export default {
  getPopularMovies,
  getTrendingMovies,
  getTopRatedMovies,
  searchMovies,
  getMovieDetails,
};
