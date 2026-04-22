import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Star } from 'lucide-react';
import { getImageUrl } from '../utils/api';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const { id, title, poster_path, vote_average, release_date } = movie;
  const year = release_date ? release_date.substring(0, 4) : 'N/A';
  const rating = vote_average ? vote_average.toFixed(1) : 'NR';

  return (
    <div className="movie-card">
      <div className="card-image-wrapper">
        <img 
          src={getImageUrl(poster_path, 'w500')} 
          alt={title} 
          className="card-image"
          loading="lazy"
        />
        <div className="card-overlay glass">
          <Link to={`/movie/${id}`} className="play-btn">
            <Play size={24} fill="currentColor" />
          </Link>
          <Link to={`/movie/${id}`} className="details-btn">
            View Details
          </Link>
        </div>
      </div>
      
      <div className="card-content">
        <h3 className="card-title" title={title}>{title}</h3>
        <div className="card-meta">
          <span className="card-year">{year}</span>
          <div className="card-rating">
            <Star size={14} className="star-icon" fill="currentColor" />
            <span>{rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
