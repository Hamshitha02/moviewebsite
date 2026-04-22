import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { searchMovies } from '../utils/api';
import { useFetch } from '../hooks/useFetch';
import MovieCard from '../components/MovieCard';
import { MovieCardSkeleton } from '../components/SkeletonLoader';

const SearchResults = () => {
  const { query } = useParams();
  const { data, loading, error, execute } = useFetch(searchMovies);

  useEffect(() => {
    if (query) {
      execute(query, 1);
    }
  }, [query, execute]);

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <h2 className="section-title">Search Results for "{query}"</h2>
      
      {error && <p className="api-warning">Error: {error}</p>}

      {!loading && data?.results?.length === 0 && (
        <p style={{ color: 'var(--text-muted)' }}>No movies found matching your query.</p>
      )}

      <div className="movie-grid">
        {loading ? (
          Array(10).fill(0).map((_, i) => <MovieCardSkeleton key={i} />)
        ) : (
          data?.results?.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        )}
      </div>
    </div>
  );
};

export default SearchResults;
