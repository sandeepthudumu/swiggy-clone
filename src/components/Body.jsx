import React, { useEffect, useState } from 'react';
import '../styles/Body.css';

import ResturantCards  from './ResturantCards';// {withpromotedlabl} //
import { Link } from 'react-router-dom';
import Shimmer from './shimmer';
// import useOnlineStatus from '../utils/useOnlinestatus'



function Body() {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);

  const [searchText,setsearchText] =useState()
// ///////////////////////////////////////
// const restaurantcard= withpromotedlabel (ResturantCards);


  //when ever the state variable update ,react triggers  a reconsiliation cycle(re-renders the component)

  useEffect(()=>{
    fetchData()
  },[])

const fetchData= async()=>{
  const data =await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.6868159&lng=83.2184815&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
  
console.log(data)
  const json= await data.json()
 
 setListOfRestaurants(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)

}
// conditional rendering
// if (listOfRestaurants.length === 0){
//   return <Shimmer/>

// // or
// // terinary operator

// }



  return listOfRestaurants.length === 0 ? <Shimmer/> : (
    <div className=''>
     
      <div className='flex justify-start px-5'>
      <div className='search'>
        <input type="text" className=' px-1 py-1 m-1 w-50 rounded-md border-none' value={searchText} onChange={(e)=>{
          setsearchText(e.target.value)
        }} />
        <button className='px-2 py-2 m-2 rounded-md bg-green-500' onClick={()=>{
          //filter the resturant cards and update ui component.
          // search Text
 
         const filteredresturant =  listOfRestaurants.filter(res=>res.info.name.toLowerCase().includes(searchText.toLowerCase())
          || res.info.cuisines.some(cuisine => cuisine.toLowerCase().includes(searchText.toLowerCase())) )
          setListOfRestaurants(filteredresturant);
         
        }}>search</button>
      </div>
      
<button className='px-2 py-2 m-2 rounded-md bg-gray-300  border-outline-none' onClick={()=>{
 const filteredList = listOfRestaurants.filter(res => res.info.avgRating >=4.6);
 setListOfRestaurants(filteredList);
 
}}>TopRated-RES</button>
      </div>

      <div className='flex flex-wrap'>
      {
      listOfRestaurants.map((resturant)=>{
        return ( 

        <Link key={resturant.info.id} to={"/restaurants/" + resturant.info.id }>

           <ResturantCards resturantdata={resturant}  />

           </Link>
    
         
     
        )
      })
 }
      </div>
    
    </div>
  );
}

export default Body;
