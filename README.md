# AbduStream

Personal movie and TV show discovery app built with React, Vite, and the TMDB API.

## Features
- Featured hero banner with TMDB backdrop and fallback artwork
- Horizontal movie and series rows powered by Swiper (Trending Now, Featured Series, Action, Top Rated, Comedy, Horror, Romance, Documentaries)
- Responsive header with search toggle and quick navigation menu

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root:
   ```env
   VITE_TMDB_API_KEY=your_tmdb_api_key
   ```
3. Run locally:
   ```bash
   npm run dev
   ```

## Production Build (YegaraHost / cPanel)
```bash
npm run build
```
Upload the contents of `dist/` (including `.htaccess`) to your domain or subdomain document root. Set directory permissions to `0755` and file permissions to `0644`.

## Attribution
This product uses the [TMDB API](https://www.themoviedb.org/) but is not endorsed or certified by TMDB.
