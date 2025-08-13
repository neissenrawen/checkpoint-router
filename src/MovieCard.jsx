import React from 'react';

function moviecard({ movie }) {
  <div className="movie-card">
  {/* ... */}
</div>
  return (
    <div className="movie-card" style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <img src={movie.posterURL} alt={movie.title} style={{ width: '200px', height: '300px' }} />
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <p>Rating: {movie.rating}/5</p>
    </div>

  );

}

export default moviecard;