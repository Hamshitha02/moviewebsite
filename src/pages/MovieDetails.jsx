import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchMovieDetails, getImageUrl } from '../utils/api';
import { useFetch } from '../hooks/useFetch';
import { Heart, Play, Star, Calendar, Clock } from 'lucide-react';
import VideoModal from '../components/VideoModal';
import './MovieDetails.css';

const MovieDetails = () => {
  const { id } = useParams();
  const { data: movie, loading, error, execute } = useFetch(fetchMovieDetails);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    execute(id);
    
    // Check if in favorites
    const saved = JSON.parse(localStorage.getItem('movieFavorites')) || [];
    setIsFavorite(saved.some(m => m.id === parseInt(id)));
  }, [id, execute]);

  const toggleFavorite = () => {
    if (!movie) return;
    
    const saved = JSON.parse(localStorage.getItem('movieFavorites')) || [];
    if (isFavorite) {
      const updated = saved.filter(m => m.id !== movie.id);
      localStorage.setItem('movieFavorites', JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      // Save simplified movie object
      const movieToSave = {
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        vote_average: movie.vote_average,
        release_date: movie.release_date
      };
      saved.push(movieToSave);
      localStorage.setItem('movieFavorites', JSON.stringify(saved));
      setIsFavorite(true);
    }
  };

  if (loading) return <div className="container" style={{ marginTop: '5rem' }}><div className="spinner"></div></div>;
  if (error) return <div className="container" style={{ marginTop: '5rem', color: 'var(--danger)' }}>Error: {error}</div>;
  if (!movie) return null;

  const trailer = movie.videos?.results?.find(vid => vid.type === 'Trailer' && vid.site === 'YouTube');
  const duration = `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`;
  const year = movie.release_date?.substring(0, 4);

  return (
    <div className="movie-details-page">
      <div 
        className="details-backdrop" 
        style={{ backgroundImage: `url(${getImageUrl(movie.backdrop_path, 'original')})` }}
      >
        <div className="details-gradient"></div>
      </div>

      <div className="container details-content">
        <div className="details-layout">
          
          <div className="details-poster-wrapper">
            <img 
              src={getImageUrl(movie.poster_path, 'w500')} 
              alt={movie.title} 
              className="details-poster" 
            />
          </div>

          <div className="details-info">
            <h1 className="details-title">{movie.title}</h1>
            <p className="details-tagline">{movie.tagline}</p>
            
            <div className="details-meta-row">
              <div className="meta-item rating">
                <Star size={18} fill="currentColor" />
                <span>{movie.vote_average?.toFixed(1)}</span>
              </div>
              <div className="meta-item">
                <Calendar size={18} />
                <span>{year}</span>
              </div>
              <div className="meta-item">
                <Clock size={18} />
                <span>{duration}</span>
              </div>
              <div className="meta-item status">
                {movie.status}
              </div>
            </div>

            <div className="details-genres">
              {movie.genres?.map(g => (
                <span key={g.id} className="genre-pill">{g.name}</span>
              ))}
            </div>

            <div className="details-overview">
              <h3>Overview</h3>
              <p>{movie.overview}</p>
            </div>

            <div className="details-actions">
              {trailer && (
                <button 
                  className="action-btn primary"
                  onClick={() => setShowTrailer(true)}
                >
                  <Play size={20} fill="currentColor" />
                  <span>Watch Trailer</span>
                </button>
              )}
              
              <button 
                className={`action-btn fav-btn ${isFavorite ? 'active' : ''}`}
                onClick={toggleFavorite}
              >
                <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
                <span>{isFavorite ? 'Saved to Favorites' : 'Add to Favorites'}</span>
              </button>
            </div>
            
            {/* Cast Section */}
            {movie.credits?.cast && movie.credits.cast.length > 0 && (
              <div className="details-cast">
                <h3>Top Cast</h3>
                <div className="cast-list">
                  {movie.credits.cast.slice(0, 5).map(person => (
                    <div key={person.id} className="cast-card glass">
                      <img 
                        src={getImageUrl(person.profile_path, 'w500')} 
                        alt={person.name} 
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=NA'; }}
                      />
                      <div className="cast-info">
                        <strong>{person.name}</strong>
                        <span>{person.character}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showTrailer && trailer && (
        <VideoModal videoKey={trailer.key} onClose={() => setShowTrailer(false)} />
      )}
    </div>
  );
};

export default MovieDetails;
