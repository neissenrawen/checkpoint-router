// MovieList.js
import { Link } from 'react-router-dom';
import { useState } from 'react';
import AddMovieForm from './AddMovieForm';

function MovieList({ movies, onAddMovie }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <h1>Liste des Films</h1>
      <button
        style={{
          marginBottom: '20px',
          padding: '10px 15px',
          backgroundColor: '#008CBA',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
        onClick={() => setShowForm(true)}
      >
        + Ajouter un film
      </button>
      
      {showForm && (
        <AddMovieForm
          onAdd={onAddMovie}
          onClose={() => setShowForm(false)}
        />
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {movies.map((movie) => (
          <Link
            key={movie.title}
            to={`/movies/${encodeURIComponent(movie.title)}`}
            style={{
              margin: '10px',
              textDecoration: 'none',
              color: 'black',
              border: '1px solid #ccc',
              padding: '10px',
              borderRadius: '8px',
              width: '200px',
            }}
          >
            <img
              src={movie.posterURL}
              alt={movie.title}
              style={{ width: '100%', height: 'auto' }}
            />
            <h3>{movie.title}</h3>
            <p>Note: {movie.rating}/5</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
<div className="movie-list">
  {/* ... */}
</div>

export default MovieList;