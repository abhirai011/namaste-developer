import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import ItemList from './ItemList';
import { useState } from 'react';
const RestaurantCategory = ({ data }) => {
  const [showItems, setShowItems] = useState(false);
  const handleClick = () => {
    console.log('click');
    setShowItems(!showItems);
  };
  // console.log(data);
  return (
    <div>
      {/* Accordion header */}
      <div className="w-9/12 bg-gray-50 shadow-lg mx-auto my-4  p-4 cursor-pointer ">
        <div className="flex justify-between" onClick={handleClick}>
          <span className="font-bold text-lg">
            {data.title}
            {`(${data.itemCards.length})`}
          </span>
          {showItems ? (
            <span>{<FaChevronDown />}</span>
          ) : (
            <span>{<FaChevronUp />}</span>
          )}
        </div>
        {showItems && <ItemList items={data.itemCards} />}
      </div>
    </div>
  );
};

export default RestaurantCategory;
