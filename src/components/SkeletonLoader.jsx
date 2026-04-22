import React from 'react';
import './SkeletonLoader.css';

export const MovieCardSkeleton = () => {
  return (
    <div className="movie-card-skeleton">
      <div className="skeleton card-image-skeleton"></div>
      <div className="card-content-skeleton">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-meta"></div>
      </div>
    </div>
  );
};
