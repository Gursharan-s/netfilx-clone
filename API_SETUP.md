# TMDB API Setup Guide

This Netflix Clone uses the TMDB (The Movie Database) API to fetch real movie data.

## Getting Started

### 1. Get Your API Key

1. Visit [TMDB API](https://www.themoviedb.org/settings/api)
2. Sign up for a free account (if you don't have one)
3. Go to your account settings and select "API"
4. Copy your **API Read Access Token (v4 auth)**

### 2. Configure Your Environment

1. Open the `.env` file in the project root
2. Replace `your_api_key_here` with your actual TMDB API key:

```env
VITE_TMDB_API_KEY=your_actual_api_key_here
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
```

3. Save the file
4. Restart your dev server: `npm run dev`

## What the API Provides

- **Popular Movies** - Currently trending popular content
- **Trending Movies** - Movies trending this week
- **Top Rated Movies** - Highest-rated movies of all time
- **Search** - Search for specific movies by title

## Fallback Data

If the API key is not configured or the API is unreachable, the app will automatically use the mock data from `src/data/movies.js`. This ensures the app still works even without API configuration.

## API Features Implemented

✅ **Automatic Data Fetching** - Data loads when the app starts
✅ **Loading States** - Skeleton loaders while data is fetching
✅ **Error Handling** - Graceful fallbacks if API fails
✅ **Real Movie Posters** - High-quality images from TMDB CDN
✅ **Movie Ratings & Details** - Vote averages, popularity, release dates

## Environment Variables

- `VITE_TMDB_API_KEY` - Your TMDB API key (required for real data)
- `VITE_TMDB_BASE_URL` - TMDB API base URL (defaults to v3 endpoint)

## Important Notes

- **Free Tier**: The free TMDB API has rate limiting (~40 requests per 10 seconds)
- **API Keys**: Never commit your real API key to version control
- **Images**: All poster images are served from TMDB's CDN
- **No Authentication**: This uses the simple API key method (suitable for frontend apps)

## Customizing the API

### Add More Movie Categories

Edit `src/App.jsx` and add new API calls:

```javascript
const { data: actionMovies, loading: actionLoading } = useMovies(
  () => getMoviesByGenre(28) // Action genre ID
);
```

### Create Custom Fetch Functions

Edit `src/services/tmdbApi.js` to add new API endpoints:

```javascript
export async function getMoviesByGenre(genreId, page = 1) {
  const data = await fetchFromTMDB('/discover/movie', { 
    with_genres: genreId, 
    page 
  });
  return formatMovies(data.results);
}
```

### Add Search Page

You can extend the Header search to show search results by creating a search results page component.

## Troubleshooting

### API Key Not Working
- Verify you used the **v4 auth token**, not the v3 API key
- Ensure the key has read access permissions
- Check TMDB website for account status

### Images Not Loading
- Check browser console for network errors
- Verify TMDB API is responding with poster_path data
- Try refreshing the page

### Rate Limiting
- If you see "API Error: 429", you've hit the rate limit
- Wait a few seconds and refresh the page
- Consider implementing request caching

### Fallback Data Showing
- Check the browser console for error messages
- Verify your `.env` file has the correct API key
- Check that your API key is valid in TMDB dashboard

## Reference

- [TMDB API Documentation](https://developer.themoviedb.org/docs/getting-started)
- [TMDB Image Guide](https://developer.themoviedb.org/docs/image-basics)
- [Available Movie Endpoints](https://developer.themoviedb.org/reference/movie-popular)

---

**Need Help?** Check the console for error messages - they'll point you in the right direction!
