# Netflix Clone - React.js

A responsive Netflix-inspired web application built with React and Vite. Features a dynamic movie browsing interface with hero sections, scrollable movie rows, search functionality, and a modern dark theme.

## Features

✨ **Modern UI Design**
- Netflix-inspired dark theme with red accents
- Responsive layout for desktop, tablet, and mobile devices
- Smooth animations and transitions

🎬 **Movie Browsing**
- Hero section with featured content
- Multiple movie categories (Popular Now, Trending Now, Top Rated)
- Horizontal scrollable movie rows with navigation buttons
- Real movie posters from TMDB database

🔍 **Interactive Elements**
- Hover effects on movie cards revealing:
  - Movie title
  - Rating and release year
  - Action buttons (Play, Add to List, Share)
- Search bar in header for movie discovery
- User profile section

📱 **Responsive Design**
- Desktop view (1200px+): 6 movies per row
- Tablet view (768px-1200px): 5 movies per row
- Mobile view (480px-768px): 3 movies per row
- Small mobile (<480px): 2 movies per row

🚀 **API Integration**
- Real-time data fetching from TMDB (The Movie Database)
- Loading skeleton animations while fetching data
- Error handling with automatic fallback to mock data
- Configurable API endpoint and key

## Project Structure

```
netflix-clone/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Fallback movie data
│   ├── hooks/
│   │   └── useMovies.js     # Custom hook for API data fetching
│   ├── services/
│   │   └── tmdbApi.js       # TMDB API servicearch
│   │   ├── Hero.jsx         # Featured content banner
│   │   ├── MovieCard.jsx    # Individual movie card with hover effects
│   │   ├── MovieRow.jsx     # Horizontal scrollable movie row
│   │   └── Footer.jsx       # Footer with links
│   ├── data/
│   │   └── movies.js        # Movie data arrays
│   ├── styles/
│   │   ├── index.css        # Global styles
│   │   ├── Header.css       # Header styling
│   │   ├── Hero.css         # Hero section styling
│   │   ├── MovieCard.css    # Movie card styling
│   │   ├── MovieRow.css     # Movie row styling
│   .env.example             # Environment variables template
├── index.html               # HTML entry point
├── API_SETUP.md             # API configuration guide
│   ├── App.jsx              # Main app component
│   ├── App.css              # App-level styles
│   └── main.jsx             # React entry point
├── index.html               # HTML entry point
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd netflix-clone
   ```
3. **Configure TMDB API (Optional but Recommended)**
   - Copy `.env.example` to `.env`
   - Get your API key from [TMDB API](https://www.themoviedb.org/settings/api)
   - Add your key to `.env`:
     ```
     VITE_TMDB_API_KEY=your_api_key_here
     ```
   - See [API_SETUP.md](API_SETUP.md) for detailed instructions


2. **Install dependencies**
   ```bash
   npm install
   ```

## Running the Project

### Development Server
Start the development server with hot module replacement (HMR):

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production
Create an optimized production build:

```bash
npm run build
```

### TMDB API** - Movie data source
- **Preview Production Build
Preview the production build locally:

```bash
npm run preview
```

## Technologies Used

- **React 18** - UI library
- **Vite 8** - Build tool and dev server
- **JavaScript (ES6+)** - Programming language
- **CSS3** - Styling with modern features
- **HTML5** - Markup

## Components Overview

### Header Component
- Fixed header with Netflix branding
- Navigation menu with links
- Search functionality with focus states
- User profile dropdown area
- Loading skeleton while fetching data

### Hero Component
- Large featured banner with background image
- Title and description
- Call-to-action buttons (Play, More Info)
- Gradient overlay for text readability

### MovieRow Component
- Horizontally scrollable movie container
- Scroll navigation buttons (left/right arrows)
- Dynamic show/hide of scroll buttons based on position
- Smooth scroll behavior

### MovieCard Component
- MAPI Integration

### How It Works

1. **TMDB API Service** (`src/services/tmdbApi.js`)
   - Handles all API requests
   - Formats movie data consistently
   - Manages error handling

2. **Custom Hook** (`src/hooks/useMovies.js`)
   - Fetches data automatically on component mount
   - Handles loading and error states
   - Provides loading, data, and error states

3. **Fallback System**
   -Adding New Movie Categories (API)
Edit `src/App.jsx` and add new API calls:

```javascript
const { data: actionMovies, loading: actionLoading } = useMovies(getPopularMovies);
<MovieRow title="Action Movies" movies={actionMovies} loading={actionLoading} />
```

###  If API fails or not configured, uses mock data
   - Ensures app always works
   - Shows error banner when using fallback

### Getting Started with API

See [API_SETUP.md](API_SETUP.md) for complete setup instructions.
Movie detail pages with more information
- [ ] Movie search results page
- [ ] Watch history tracking
- [ ] My List/Favorites feature with local storage
- [ ] User authentication (Firebase/Auth0)
- [ ] Video player integration
- [ ] Movie ratings and reviews
- [ ] Advanced filtering and sorting options
- [ ] Dark/Light theme toggle
- [ ] Movie recommendations based on viewing history

### Adding New Movies (Mock Data)interaction
- Rating and year information

### Footer Component
- Multi-column footer layout
- Links for various categories
- Social media links
- Copyright information

## Customization

### Adding New Movies
Edit `src/data/movies.js` and add movie objects to the arrays:

```javascript
{
  iTroubleshooting

### API Not Working
- Check that you've added your TMDB API key to `.env`
- Verify the key is valid on the TMDB website
- Check browser console for error messages
- See [API_SETUP.md](API_SETUP.md) for detailed troubleshooting

### HMR Not Working
- Clear browser cache
- Restart dev server: `npm run dev`
- Check VS Code terminal for errors

### Build Errors
- Run `npm install` to update dependencies
- Check `package.json` and `vite.config.js`
- Look for console errors in browser

### Images Not Loading
- Verify TMDB API is returning poster_path data
- Check browser network tab for 404 errors
- Try refreshing the page

## License

This project is open source and available under the MIT License.

## Credits

This Netflix Clone is a React learning project inspired by Netflix's UI/UX design. Movie data is provided by [TMDB (The Movie Database)](https://www.themoviedb.org/).

## Getting Help

For issues or questions:
1. Check the browser console for error messages
2. Verify that Node.js (v14+) is installed
3. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
4. Review [API_SETUP.md](API_SETUP.md) for API configuration help
5## Adjusting Responsive Breakpoints
Edit the media queries in the CSS files to change breakpoints:
- Desktop: `1200px`
- Tablet: `768px`
- Mobile: `480px`

## Features to Implement

Future enhancements could include:
- [ ] Real API integration (TMDB API)
- [ ] Movie detail pages
- [ ] Watch history tracking
- [ ] My List functionality
- [ ] User authentication
- [ ] Video player
- [ ] Ratings and reviews
- [ ] Filtering and sorting options
- [ ] Dark/Light theme toggle

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available under the MIT License.

## Credits

This Netflix Clone is a React learning project inspired by Netflix's UI/UX design. All placeholder images are from placeholder.com.

## Getting Help

For issues or questions:
1. Check the browser console for error messages
2. Verify that Node.js (v14+) is installed
3. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
4. Check Vite documentation: https://vitejs.dev

---

**Happy Coding! 🚀**

