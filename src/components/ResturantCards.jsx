import React, { useContext } from 'react';
import '../styles/ResturantCards.css';
import { CDN_URL } from '../utils/constants';
import Usercontext from './Usercontext';

function ResturantCards(props) {
  const { resturantdata } = props;
  const { cloudinaryImageId, name, cuisines, avgRating, costForTwo, sla } = resturantdata?.info;

  console.log(resturantdata)
  return (
 
      <div className='m-4 p-4 w-[250px] rounded-md  bg-orange-500 hover:bg-yellow-500'>
       
          <img className="rounded-md" src={CDN_URL + cloudinaryImageId} alt="rest-logo" />
        

        <h5>{name}</h5>
        <h4>{cuisines.join(", ")}</h4>
         <h4>{avgRating} Stars</h4>
        <h4>{costForTwo} For two</h4>
        <h4>{sla.deliveryTime} minutes</h4> 
        {/* <h4 className='w-15 rounded-md p-2 bg-slate-500'>User : {loggedInUserID}</h4>  */}
  
    </div>
  );
}

// //////////////////////////////////////////////////////////////////////////////
// this part is for promotedlabel on the cards so its optional
// higher order component 

// input -H0C takes ResturantCards and returns restaurantpromotedcards => output will be ResturantCardspromoted

// const withpromotedlabel = (ResturantCards)=>{
//   return(props)=>{
//     return (<div>
//       <label>Promoted</label>
//       <ResturantCards {...props}/>
//     </div>)
//   }
// }
////////////////////////////////////////////////////////////////////////////////////////////////////
export default ResturantCards;
