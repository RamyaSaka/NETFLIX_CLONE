import React, { useEffect, useState } from 'react'
import HeroBg from '../assets/herobg2.jpg'
import { Bookmark, Play } from 'lucide-react'
import { Link } from 'react-router';

const Hero = () => {
    const [movie,setMovie] = useState(null);

    const options = {
     method: 'GET',
     headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhY2VmZTczZTgwMmI1NTI4MDUzYmNlOGI4MzZkZWYyOCIsIm5iZiI6MTc2MzQzNTg3OS4yNTgsInN1YiI6IjY5MWJlNTY3N2MyYWMzNTAyZTQ0NmVhMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.mMut1yiHSgCgkiT3trBA1jPfWoH0Ghqk385PXcgjLDg'
  }
};

useEffect(() => {
    fetch('https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1', options)
     .then(res => res.json())
     .then((res) => {
        if(res.results && res.results.length > 0){
            const randomIndex  = Math.floor(Math.random() * res.results.length)
            setMovie(res.results[randomIndex])
        }
    })
     .catch(err => console.error(err));

},[])


if(!movie){
    return <p className='text-white'>Loading...</p>
}
  return (
    <div className='text-white relative'>
        <img src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`} alt="bg-img" className='w-full rounded-2xl h-[480px]
        object-center object-cover'/>
        <div className='flex space-x-2 md:space-x-4 absolute bottom-3 left-4
        md:bottom-8 md:left-10 font-medium'>
            <button className='flex justify-center item-center bg-white
            hover:bg-gray-200 text-[#e50914] py-3 px-4 rounded-full
            cursor-pointer text-sm md:text-base'><Bookmark className="mr-2 w-4 h-5 md:w-5 md:h-5"/>Save For Later</button>
            <Link to={`/movie/${movie.id}`}>
            <button className='flex justify-center item-center bg-[#e50914]
            hover:bg-gray-200 text-white py-3 px-4 rounded-full
            cursor-pointer text-sm md:text-base'><Play className="mr-2 w-4 h-5 md:w-5 md:h-5"/>Watch Now</button>
            </Link>
        </div>
    </div>
  )
}

export default Hero