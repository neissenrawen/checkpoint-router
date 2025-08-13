// MovieDetails.js
import { useParams, Link } from 'react-router-dom';

function MovieDetails({ movies }) {
  const { title } = useParams();

  const decodedTitle = decodeURIComponent(title);
  const movie = movies.find((m) => m.title === decodedTitle);

  if (!movie) {
    return <div>Film non trouvé</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>{movie.title}</h2>
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{ width: '300px', display: 'block', marginBottom: '20px' }}
      />
      <p>{movie.description}</p>
      <h3>Trailer</h3>
      <iframe
        width="560"
        height="315"
        src={movie.trailerLink}
        title="Trailer"
        frameBorder="0"
        allowFullScreen
        style={{ maxWidth: '100%' }}
      ></iframe>
      <br />
      <br />
      <Link to="/">Retour à l'accueil</Link>
    </div>
  );
}

export default MovieDetails;