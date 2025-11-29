import React, { useContext } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import { Datacontext } from '../Context/Datacontext';

function WishlistPanel() {
  const { isheart, heart } = useContext(Datacontext);

  return (
    <div className="fixed top-0 left-0 w-full h-screen overflow-hidden z-50 pointer-events-none">
      <div className={`absolute top-0 right-0 w-full h-full bg-white transition-transform duration-500 pointer-events-auto
        ${isheart ? "translate-y-0" : "translate-y-full"}`}>
        <IoCloseOutline className="text-3xl mt-3 right-5 top-0 absolute cursor-pointer" onClick={heart} />
        <div className="pt-40 p-4 text-center">
          <h1 className="text-xl font-bold">Aww ..Snap. Your wish list is empty!</h1>
          <p className="text-sm mt-2">Check out our latest arrivals and stay up to date with our latest styles!</p>
          <div className="mt-10">
            <a className="bg-black rounded p-3 text-white font-bold cursor-pointer">Start Shopping</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WishlistPanel;
