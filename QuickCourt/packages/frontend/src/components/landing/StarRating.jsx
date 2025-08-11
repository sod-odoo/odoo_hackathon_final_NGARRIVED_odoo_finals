import React from 'react';
import SvgStar from './icons/SvgStar';

const StarRating = ({ rating = 0, maxRating = 5, className = "", showRating = true }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = maxRating - Math.ceil(rating);

  return (
    <div className={`flex items-center ${className}`}>
      {/* Full Stars */}
      {[...Array(fullStars)].map((_, index) => (
        <SvgStar
          key={`full-${index}`}
          className="w-5 h-5 text-yellow-400"
          filled={true}
        />
      ))}

      {/* Half Star */}
      {hasHalfStar && (
        <div className="relative">
          <SvgStar className="w-5 h-5 text-gray-300" filled={true} />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <SvgStar className="w-5 h-5 text-yellow-400" filled={true} />
          </div>
        </div>
      )}

      {/* Empty Stars */}
      {[...Array(emptyStars)].map((_, index) => (
        <SvgStar
          key={`empty-${index}`}
          className="w-5 h-5 text-gray-300"
          filled={true}
        />
      ))}

      {/* Rating Number */}
      {showRating && (
        <span className="ml-2 text-sm text-gray-600">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default StarRating;
