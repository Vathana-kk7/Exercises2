import React, { useContext } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import { Datacontext } from '../Context/Datacontext';

function CartPanel() {
  const { iscart, showcart, heart } = useContext(Datacontext);

  return (
    <div className={`bg-white top-0 absolute w-full transition-transform duration-500 h-full
      ${iscart ? "translate-x-0" : "translate-x-full"}`}>
      <div className="p-5 flex justify-end border-b border-gray-200">
        <div onClick={heart}>
          <IoCloseOutline className="text-xl text-gray-800 right-0 top-0 cursor-pointer" />
        </div>
        <div onClick={showcart}>
          <IoCloseOutline className="text-3xl mt-3 left-5 top-0 absolute cursor-pointer overflow-hidden" />
        </div>
      </div>

      <div className="text-center">
        <h1 className="text-2xl font-bold mt-5">Your bag is empty</h1>
        <p className="p-7">Check out our latest arrivals stay up-to-date with latest styles</p>
        <h1 className="text-2xl font-eng">Start shopping</h1>
      </div>

      <div className="flex justify-center items-center mt-5 gap-3">
        <button className="bg-black text-white text-xl font-eng rounded p-2 px-25 mb-3">Shop Women</button>
        <button className="bg-black text-white text-xl font-eng rounded p-2 px-30 mb-3">Shop Men</button>
      </div>
    </div>
  );
}

export default CartPanel;

