import React, { useState } from 'react';

function Filter({ onFilterChange }) {
  const [title, setTitle] = useState('');
  const [rating, setRating] = useState(0);

  const handleSubmit = () => {
    onFilterChange({ title, rating });
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Filter by title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select
        value={rating}
        onChange={(e) => setRating(parseFloat(e.target.value))}
      >
        <option value={0}>All Ratings</option>
        <option value={1}>1+</option>
        <option value={2}>2+</option>
        <option value={3}>3+</option>
        <option value={4}>4+</option>
        <option value={5}>5</option>
      </select>
      <button onClick={handleSubmit}>Filter</button>
    </div>
  );
}

export default Filter;