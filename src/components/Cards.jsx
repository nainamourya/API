import React from "react";

const Cards = (props) => {
  return (
    <div>
      <div className="bg-gray-800 text-white flex justify-between items-center  w-full px-7 py-3 rounded mb-3   ">
        <img className="h-40" src={props.download_url} alt="" />
        <h1>{props.author}</h1>
      </div>
    </div>
  );
};

export default Cards;
