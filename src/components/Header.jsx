import React  from 'react';
import { LOGO_URL } from '../utils/constants';
import "../styles/Header.css";
import { useState ,useContext} from 'react';
import { Link } from 'react-router-dom';
import Usercontext from './Usercontext';
import { FaShoppingCart } from "react-icons/fa";
import { IoPerson } from "react-icons/io5";
import { useSelector } from 'react-redux';
import { MdKeyboardDoubleArrowRight } from "react-icons/md";




function Header() {
  let [btnName ,setbtnName] =useState("login")

  
const {loggedInUser} =useContext(Usercontext)

//subscripbing to the store using  SELECTOR

const  cartItems =useSelector((store)=>store.Cart.items)

console.log(cartItems)
  return (
    <div className='flex justify-between bg-white'>
        <div className='logo-container'>
            <img className='w-20 p-3' src={LOGO_URL}  />
        </div>
      <div className='p-10'>
        <ul className='flex justify-evenly gap-5'>
            <li className='px-4  hover:text-orange-500'><Link to="/">Home</Link></li>
            <li className='px-4  hover:text-orange-500'><a href="">help</a></li>
         
            <li className='px-4  hover:text-orange-500'>
   <Link to="/about">About</Link>
              </li>
          
            <li className='px-4  hover:text-orange-500'><Link to="/groceries">Groceries </Link></li>
            <li className="px-4 hover:text-orange-500">
              
    <Link to="/cart" className="flex items-center space-x-2">
        <FaShoppingCart /><MdKeyboardDoubleArrowRight />

        <span>{cartItems.length}</span>
    </Link>
</li>
            <button className='btn-login px-4  hover:text-orange-500' onClick={()=>{btnName=== "login"? setbtnName("logout"):setbtnName("login")}}
              
              >{btnName}</button>
   <li className="flex items-center space-x-2 hover:text-orange-500">
  <Link to="/default user" className="flex items-center space-x-2">
    <span>{loggedInUser}</span>
    <span><IoPerson /></span>
  </Link>
</li>

        </ul>
        </div>
        </div>
  )
}

export default Header;
