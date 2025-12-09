import React from "react";

const Card = ({ title, image, point1, point2 }) => {
  return (
    <div
      className="bg-white rounded-2xl mt-24 px-6 w-[300px] 
      hover:scale-105 transition-all duration-300 ease-out cursor-pointer shadow-2xl"
    >
      {/* Heading */}
      <h2 className="text-xl font-bold text-gray-900 text-center mb-4">
        {title}
      </h2>

      {/* Image */}
      <div className="w-full h-40 overflow-hidden rounded-xl mb-4">
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>

      {/* Sub Points */}
      <ul className="text-gray-700 text-base space-y-2">
        <li className="flex items-start gap-2">
          <span className="text-blue-600 font-bold">•</span> {point1}
        </li>
        <li className="flex items-start gap-2">
          <span className="text-blue-600 font-bold">•</span> {point2}
        </li>
      </ul>
    </div>
  );
};

export default Card;
