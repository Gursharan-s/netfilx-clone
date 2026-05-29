<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Netflix Clone - React.js Project Instructions

## Project Overview
A responsive Netflix-inspired web application built with React and Vite featuring dynamic movie browsing with hero sections, scrollable movie rows, and modern UI design.

## Key Technologies
- React 18 for UI
- Vite 8 for build/dev server
- CSS3 for responsive styling
- Mock data for movies (easily replaceable with real API)

## Project Structure
```
src/
├── components/       # React components (Header, Hero, MovieCard, MovieRow, Footer)
├── styles/          # CSS files for each component
├── data/            # Mock movie data (movies.js)
├── App.jsx          # Main component
└── main.jsx         # Entry point
```

## Running the Project
```bash
# Development server (HMR enabled)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Development Guidelines

### Component Organization
- One component per file in `src/components/`
- CSS in separate files in `src/styles/`
- Keep components focused and reusable

### Styling
- Global styles in `src/styles/index.css`
- Component-specific styles in respective CSS files
- Responsive design using media queries (1200px, 768px, 480px breakpoints)
- Netflix dark theme: #141414 background, #e50914 red accent

### Data Management
- Movie data in `src/data/movies.js`
- Add new movies to arrays: `movies`, `trendingMovies`, `topRated`
- Each movie object needs: id, title, image, rating, year

## Component Customization

### Adding Features
- Integrate real movie API (TMDB, OMDb)
- Add video player functionality
- Implement user authentication
- Add My List/Favorites feature
- Create movie detail pages

### Modifying Movie Data
Replace placeholder images with real URLs in `src/data/movies.js`:
```javascript
image: "https://your-api.com/poster.jpg"
```

### Styling Updates
- Modify component CSS files directly
- Update colors in theme (currently Netflix red #e50914)
- Adjust responsive breakpoints in media queries

## Common Tasks

### Add New Movie Row
1. Create movie array in `src/data/movies.js`
2. Import in `src/App.jsx`
3. Add `<MovieRow title="..." movies={...} />` component

### Customize Colors
Find and replace in all CSS files:
- `#e50914` for Netflix red
- `#141414` for dark background
- `#ffffff` for text

### Responsive Design Testing
Use Chrome DevTools to test breakpoints:
- 1200px+ (Desktop)
- 768px - 1200px (Tablet)
- 480px - 768px (Mobile)
- <480px (Small Mobile)

## Troubleshooting

### HMR Not Working
- Clear browser cache
- Restart dev server: `npm run dev`
- Check VS Code terminal for errors

### Build Errors
- Run `npm install` to update dependencies
- Check `package.json` and `vite.config.js`
- Look for console errors in browser

### Images Not Loading
- Verify image URLs are correct
- Check browser network tab for 404 errors
- Ensure URLs are publicly accessible

## Performance Tips
- Use CSS transforms for smooth animations
- Lazy load images for production
- Minimize re-renders with React.memo for MovieCard
- Keep component hierarchy shallow

## Best Practices
- Write semantic HTML
- Use CSS variables for repeated values
- Keep styles DRY (Don't Repeat Yourself)
- Test responsive design on actual devices
- Comment complex logic in components
