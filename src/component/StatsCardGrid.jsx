import React from "react";

const StatsCardGrid = ({ data }) => {
  return (
    <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-6 py-10">
      {data.map((item, index) => (
        <div
          key={index}
          className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-md
                     hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          {/* Image */}
          <img
            src={item.image}
            alt={item.text}
            className="w-16 h-16 object-contain mb-4"
          />

          {/* Span / Highlight Value */}
          <span className="text-3xl font-extrabold text-[#C01C28] mb-1">
            {item.span}
          </span>

          {/* Text */}
          <p className="text-gray-700 text-center text-sm md:text-base">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StatsCardGrid;
