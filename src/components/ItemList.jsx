import React from 'react';
import { CDN_URL } from '../utils/constants';
import { addItem, removeItem } from '../utils/cartslice';
import { useDispatch } from "react-redux";

const ItemList = ({ items }) => {
  const dispatch = useDispatch();

  const handleAddItem = (item) => {
    // Dispatch an action with the specific item
    dispatch(addItem(item));
  };

  const handleRemoveItem = (item) => {
    // Dispatch an action to remove the specific item
    dispatch(removeItem(item));
  };

  return (
    <div className="flex flex-col items-center space-y-5">
      {items.map((item) => (
        <div
          key={item.card.info.id}
          className="flex items-center w-full max-w-md p-4 border-b-2 border-gray-500 space-x-4"
        >
          <div className="flex-shrink-0 w-20 h-auto">
            <img
              src={CDN_URL + item.card.info.imageId}
              alt={item.card.info.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col flex-grow">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-lg">{item.card.info.name}</span>
              <span className="text-orange-500">
                {item.card.info.price
                  ? item.card.info.price / 100
                  : item.card.info.defaultPrice / 100}₹
              </span>
            </div>
            <p className="text-sm mt-2 text-gray-600">{item.card.info.description}</p>
            <div className="flex space-x-4 mt-2">
              <button
                onClick={() => handleAddItem(item)}
                className="w-20 py-1 rounded-md bg-black text-white"
              >
                Add
              </button>
              <button
                onClick={() => handleRemoveItem(item)}
                className="w-20 py-1 rounded-md bg-red-500 text-white"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
