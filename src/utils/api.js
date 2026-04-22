import axios from 'axios';
import { MOCK_MOVIES, MOCK_GENRES, MOCK_MOVIE_DETAILS } from './mockData';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

// Interceptor to serve mock data if API key is not set or returns 401 Unauthorized
tmdbApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const isUnauthorized = error.response && error.response.status === 401;
    const isMockKey = API_KEY === 'your_api_key_here' || !API_KEY;
    
    if (isUnauthorized || isMockKey) {
      console.warn("Using mock data: Valid TMDB API key is missing.");
      const url = error.config ? error.config.url : '';
      
      if (url.includes('/genre/movie/list')) {
        return Promise.resolve(MOCK_GENRES);
      } else if (url.includes('/movie/') && !url.includes('/movie/popular') && !url.includes('/search/') && !url.includes('/discover/')) {
        // Extract ID from url, e.g. /movie/155
        const match = url.match(/\/movie\/(\d+)/);
        const movieId = match ? match[1] : 1;
        return Promise.resolve(MOCK_MOVIE_DETAILS(movieId));
      } else {
        // Fallback for trending, popular, search, discover
        return Promise.resolve(MOCK_MOVIES);
      }
    }
    
    return Promise.reject(error);
  }
);

// If the key is known to be bad locally, we can also intercept the request
tmdbApi.interceptors.request.use((config) => {
    if (API_KEY === 'your_api_key_here' || !API_KEY) {
        // Force the request to fail early so the response interceptor catches it,
        // or just return a dummy Promise. Actually, best strategy is to let it fail or 
        // cancel the request. But throwing an error triggers the response interceptor's error handler too!
        throw { response: { status: 401 }, config }; 
    }
    return config;
});

export const getImageUrl = (path, size = 'w500') => {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Poster';
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

export const fetchTrending = (timeWindow = 'day') => tmdbApi.get(`/trending/movie/${timeWindow}`);
export const fetchPopular = (page = 1) => tmdbApi.get('/movie/popular', { params: { page } });
export const searchMovies = (query, page = 1) => tmdbApi.get('/search/movie', { params: { query, page } });
export const fetchMovieDetails = (id) => tmdbApi.get(`/movie/${id}`, { params: { append_to_response: 'videos,credits,similar' } });
export const fetchGenres = () => tmdbApi.get('/genre/movie/list');
export const discoverMovies = (params) => tmdbApi.get('/discover/movie', { params });

export default tmdbApi;
