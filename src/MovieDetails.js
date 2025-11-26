import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MovieDetails = () => {


    const { id } = useParams();
    const [movie, setMovie] = useState(null);
  
    const fetchMovie = async () => {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=ab6804c&i=${id}&plot=full`
      );
      const data = await res.json();
      setMovie(data);
    };
  
    useEffect(() => {
      fetchMovie();
    }, []);
  
    if (!movie) return <div>Loading...</div>;
    return ( <div className="details">
        <div className="but-contain">
            <Link to={'/'}>
            <button className="back-button">
                Back
            </button>
            </Link>
        </div>
        <div style={{ padding: "20px" }}>
      <h1>{movie.Title}</h1>
      <img src={movie.Poster} alt={movie.Title} width="200" />

      <p><strong>Year:</strong> {movie.Year}</p>
      <p><strong>Released:</strong> {movie.Released}</p>
      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Actors:</strong> {movie.Actors}</p>
      <p><strong>Plot:</strong> {movie.Plot}</p>
      <p><strong>Language:</strong> {movie.Language}</p>
      <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
      <p><strong>Minutes:</strong> {movie.Runtime}</p>
    
    </div>
    </div> );
}
 
export default MovieDetails;