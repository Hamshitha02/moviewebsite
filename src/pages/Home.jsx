import React, { useEffect } from 'react';
import { useFetch } from '../hooks/useFetch';
import { fetchTrending, fetchPopular, getImageUrl } from '../utils/api';
import MovieCard from '../components/MovieCard';
import { MovieCardSkeleton } from '../components/SkeletonLoader';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import './Home.css';

const Home = () => {
  const { data: trendingData, loading: trendingLoading, execute: getTrending, error: trendingError } = useFetch(fetchTrending);
  const { data: popularData, loading: popularLoading, execute: getPopular, error: popularError } = useFetch(fetchPopular);

  useEffect(() => {
    getTrending('day');
    getPopular(1);
  }, [getTrending, getPopular]);

  const heroMovie = trendingData?.results?.[0];
  const loading = trendingLoading || popularLoading;

  return (
    <div className="home-container">
      {/* Hero Section */}
      {heroMovie && (
        <section className="hero-section">
          <div className="hero-backdrop" style={{ backgroundImage: `url(${getImageUrl(heroMovie.backdrop_path, 'original')})` }}>
            <div className="hero-gradient"></div>
          </div>
          <div className="container hero-content">
            <h1 className="hero-title">{heroMovie.title || heroMovie.name}</h1>
            <p className="hero-overview">{heroMovie.overview}</p>
            <div className="hero-actions">
              <Link to={`/movie/${heroMovie.id}`} className="hero-btn primary">
                <Play size={20} fill="currentColor" />
                <span>Watch Trailer</span>
              </Link>
              <Link to={`/movie/${heroMovie.id}`} className="hero-btn secondary glass">
                More Info
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Warning if no API Key */}
      {trendingError && (
        <div className="container" style={{ marginTop: '2rem' }}>
          <div className="api-warning glass">
            <h3>API Error</h3>
            <p>{trendingError}</p>
            <p className="warning-note">Did you provide a valid TMDB API key in the .env file?</p>
          </div>
        </div>
      )}

      {/* Trending Section */}
      <section className="container movie-section">
        <h2 className="section-title">Trending Today</h2>
        <div className="movie-grid">
          {trendingLoading ? (
            Array(10).fill(0).map((_, i) => <MovieCardSkeleton key={i} />)
          ) : (
            trendingData?.results?.slice(1, 11).map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))
          )}
        </div>
      </section>

      {/* Popular Section */}
      <section className="container movie-section">
        <h2 className="section-title">Popular Movies</h2>
        <div className="movie-grid">
          {popularLoading ? (
            Array(10).fill(0).map((_, i) => <MovieCardSkeleton key={i} />)
          ) : (
            popularData?.results?.slice(0, 10).map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
