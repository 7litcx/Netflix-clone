import React, { useEffect, useRef } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'



const TitleCards = ({title,category}) => {
  
  const [apiData, setApiData] = React.useState([]);
    const cardsRef = useRef();

    const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NzQ3NzY2MjJjZjRlMWE0NmE5OThjODYxYjZlNTNlYiIsIm5iZiI6MTc1NDkwMjM1My45MjUsInN1YiI6IjY4OTlhZjUxYWVjYjZjNjQ4NjZkNmQ0ZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.xr5T388DFcwjAMf91SM-fE4ErnjJirWOkQJq02mXo-8'
  }
};



  const handlewheel = (event)=>{
      event.preventDefault();
      cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(()=>{
    
    fetch(`https://api.themoviedb.org/3/movie/${category?category :"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));


    cardsRef.current.addEventListener('wheel', handlewheel);
  },[])

  return (
    <div className='titlecards'>
      <h2>{title?title :"Popular on Netflix" }</h2>
      <div className="cards-list" ref={cardsRef}>
        {apiData.map((card,index)=>{
           return <div className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
           </div>
        })}
      </div>
    </div>
  )
}

export default TitleCards
