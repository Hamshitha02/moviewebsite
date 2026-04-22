import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('movieFavorites')) || [];
    setFavorites(saved);
  }, []);

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <h2 className="section-title">Your Favorites</h2>

      {favorites.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-muted)' }}>
          <h3>No favorites yet</h3>
          <p>Find some movies you like and save them for later!</p>
        </div>
      ) : (
        <div className="movie-grid">
          {favorites.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
