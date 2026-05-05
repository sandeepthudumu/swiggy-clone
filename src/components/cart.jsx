import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ItemList from './ItemList';
import { clearCart } from '../utils/cartslice';


const Cart = () => {
  const cartItems = useSelector((store) => store.Cart?.items );

  const dispatch =useDispatch();

const handleclearcart =()=>{
dispatch(clearCart());
}
  return (
    <div>
      <ItemList items={cartItems}/>

<div className="flex flex-col items-center justify-center mt-4">
  <button
    className="p-2 m-2 bg-black text-white rounded-lg"
    onClick={handleclearcart}
  >
    Clear Cart
  </button>

  {cartItems.length === 0 && (
    <h1 className="mt-4 text-gray-700 text-center text-lg">
      Your Cart is Empty
    </h1>
  )}
</div>

    
    </div>
  );
};

export default Cart;
