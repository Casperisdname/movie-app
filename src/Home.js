import search from './images/s-icon.png'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';


const Home = () => {

    const [list,setList] = useState('')
  const [movies, setMovies] = useState([]);

  const handle = (e) =>{ 
    setList(e.target.value)
  }

  const searchMovies = async () => {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=ab6804c&s=${list}`
    );
    const data = await res.json();

    if (data.Search) {
      setMovies(data.Search);
    }
  };
  const trending = ["avengers", "john wick", "spiderman", "fast and furious", "harry potter"];
  const loadTrending = async () => {
    const random = trending[Math.floor(Math.random() * trending.length)];

    const res = await fetch(
      `https://www.omdbapi.com/?apikey=ab6804c&s=${random}`
    );
    const data = await res.json();

    if (data.Search) {
      setMovies(data.Search);
    }
  };

  useEffect(() => {
    loadTrending();
  }, []);
  

    return ( <div className="home">
        <div className="App">
     Cinefy 
     </div>
     <div className="searchbar">
      <div className='hi'>
      <img className='search-image' src={search} alt="" />
      <input className="search" type="text" placeholder='search for your interest' value={list} onChange={handle}/>
      <button className='button-s' onClick={searchMovies}>Search</button>
      </div>
     </div>

     <div>
      <div className='movie-container'>
      {movies.map((movie) => (
            <div className='moviebox' key={movie.imdbID}>
              <div className='dem'>
              <img className='result-image' src={movie.Poster} width="120" alt={movie.Title} />
              <p className='result-text'>{movie.Title} ({movie.Year})</p>
              <Link to={`/movie/${movie.imdbID}`}>
              <button className='view-details'>View Details</button>
            </Link>
            
              </div>
         
            </div>
        ))}
      </div>
     </div>
    </div>  );
}
 
export default Home;