# Movie App

A React app for browsing and saving movies, built with the TMDB API.

## Features

- Browse popular movies on load
- Search movies by title
- Save favorites — persisted to localStorage
- Ratings and overviews on hover

## Tech

- React 19 + Vite
- React Router for navigation
- Context API for favorites state
- TMDB API for movie data

## Setup

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Get a free API key from [themoviedb.org](https://www.themoviedb.org/settings/api)

3. Create a `.env.local` file in the root:
   ```
   VITE_TMDB_API_KEY=your_api_key_here
   ```

4. Start the dev server:
   ```bash
   npm run dev
   ```
