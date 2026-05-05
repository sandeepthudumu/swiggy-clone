import React from 'react';
import ItemList from './itemList';
import { LuArrowDown } from "react-icons/lu";

const ResCategories = ({ data, showItems, setShowIndex }) => {
  return (
    <div>
      {/* Accordion Header */}
      <div
        className='w-6/12 mx-auto my-2 bg-green-100 shadow-sm p-2 flex justify-between cursor-pointer'
        onClick={setShowIndex}
      >
        <span className='font-bold text-lg cursor-pointer'>
          {data.title} ({data.itemCards.length})
        </span>
        <span><LuArrowDown /></span>
      </div>
      {showItems && <ItemList items={data.itemCards} />}
    </div>
  );
};

export default ResCategories;
