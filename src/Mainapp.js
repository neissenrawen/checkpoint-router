import React, { useState } from 'react';
import Moviecard from './Moviecard';
import MovieList from './MovieList';
import Filter from './Filter';

function App() {
  const [movies, setMovies] = useState([
    {
      title: 'Inception',
      description: 'A thief who steals corporate secrets through dream-sharing technology.',
      posterURL: 'https://image.url/inception.jpg',
      rating: 4.5,
    },
    // Add more initial movies if needed
  ]);
  
  const [filterTitle, setFilterTitle] = useState('');
  const [filterRating, setFilterRating] = useState(0);
  
  const handleAddMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const handleFilterChange = ({ title, rating }) => {
    setFilterTitle(title);
    setFilterRating(rating);
  };

  // Filter movies based on title and rating
  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
    movie.rating >= filterRating
  );

  return (
    <div>
      <h1>My Movie App</h1>
      <Filter onFilterChange={handleFilterChange} />
      <MovieList movies={filteredMovies} />
      <AddMovieForm onAddMovie={handleAddMovie} />
    </div>
  );
}

// You will also create AddMovieForm component to handle adding new movies

export default App;