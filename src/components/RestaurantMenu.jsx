import React, { useState } from 'react';
import useRestaurantMenu from '../utils/useRestaurantMenu';
import Shimmer from './shimmer';
import { useParams } from "react-router-dom";
import ResCategories from './ResCategories';
import { MENU_API } from '../utils/constants';

const RestaurantMenu = () => {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);
  console.log(resId)
  


  // Track the currently open category
  const [showIndex, setShowIndex] = useState(null);

  if (resInfo === null) return <Shimmer />;

  const { name, cuisines, costForTwoMessage } = resInfo?.cards[2]?.card?.card?.info || {};
  const categories = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
    (c) => c.card?.["card"]?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
  ) || [];

  return (
    <div className='text-center my-6'>
      <h1 className='font-extrabold my-6'>{name}</h1>
      {/* <p>{cuisines?.join(", ")} - {costForTwoMessage}</p> */}

      {/* Categories accordions */}
      {categories.map((category, index) => (
        <ResCategories
          key={category?.card?.card.name || index}
          data={category?.card?.card}
          showItems={index === showIndex}
          setShowIndex={() => setShowIndex(index === showIndex ? null : index)}
        />
      ))}
    </div>
  );
};

export default RestaurantMenu;


// import React from 'react'
// import useRestaurantMenu from '../utils/useRestaurantMenu';
// import Shimmer from './shimmer';

// import {useParams} from "react-router-dom"
// import ResCategories from './ResCategories';

// const RestaurantMenu = () => {

//   // const [resInfo,setResInfo] =useState(null)

//   const { resId } = useParams();

// const resInfo = useRestaurantMenu(resId)

// // useEffect(()=>{
// //     fetchMenu();
// // },[])

// // const fetchMenu = async()=>{
// //     const data = await fetch(MENU_API + resId);

// // const json = await data.json();
// // console.log(json)
// // setResInfo(json.data)
// // };
// if (resInfo ===null) return <Shimmer/>
// // console.log(resInfo)
// const {name} =
// resInfo?.cards[2]?.card?.card?.info;

// const {itemCards} = 
// resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[4]?.card?.card;
// //  console.log(resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[4]?.card?.card)

//  const categories = 
// resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
// (c)=>c.card?.["card"]?.["@type"]==="type.googleapis.com/swiggy.presentation.food.v2.ItemCategory")
// console.log(categories)

//   return   (  
//  <div className='text-center  my-6'>
  
//       <h1 className='font-extrabold my-6 '>{name}</h1>
//       <p>{cuisines?.join(",")}-{costForTwoMessage}</p>
   
// {/* categories accordions */}
//     {categories.map((category)=>{
//       <ResCategories data={category?.card?.card}/>
//     })}
//     </div>
//   )
// }

// export default RestaurantMenu;
// {
//   itemCards.map((item)=>(
//     <li key={item.card.info.id}>
//       {item.card.info.name}-{" Rs-"}
//       {item.card.info.price /100|| item.card.info.defaultPrice/100}
//     </li>
//   ))
// }