// AddMovieForm.js
import { useState } from 'react';

function AddMovieForm({ onAdd, onClose }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [posterURL, setPosterURL] = useState('');
  const [rating, setRating] = useState('');
  const [trailerLink, setTrailerLink] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !posterURL || !rating || !trailerLink) {
      alert('Veuillez remplir tous les champs');
      return;
    }
    const newMovie = {
      title,
      description,
      posterURL,
      rating: parseFloat(rating),
      trailerLink,
    };
    onAdd(newMovie);
    onClose();
  };
  <div className="form-container">
  {/* ... */}
</div>

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>Ajouter un film</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            style={styles.input}
            type="text"
            placeholder="Titre"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            style={styles.input}
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            style={styles.input}
            type="text"
            placeholder="URL de l'affiche"
            value={posterURL}
            onChange={(e) => setPosterURL(e.target.value)}
          />
          <input
            style={styles.input}
            type="number"
            step="0.1"
            placeholder="Note (ex: 4.5)"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />
          <input
            style={styles.input}
            type="text"
            placeholder="Lien de la bande annonce"
            value={trailerLink}
            onChange={(e) => setTrailerLink(e.target.value)}
          />
          <div style={{ marginTop: '10px' }}>
            <button type="submit" style={styles.button}>Ajouter</button>
            <button type="button" style={styles.button} onClick={onClose}>Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center'
  },
  modal: {
    backgroundColor: 'white', padding: '20px', borderRadius: '8px', maxWidth: '400px', width: '100%'
  },
  form: {
    display: 'flex', flexDirection: 'column'
  },
  input: {
    marginBottom: '10px', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'
  },
  button: {
    padding: '8px 12px', marginRight: '10px', border: 'none', borderRadius: '4px', backgroundColor: '#4CAF50', color: 'white', cursor: 'pointer'
  }
};

export default AddMovieForm;