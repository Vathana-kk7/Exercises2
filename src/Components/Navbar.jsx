import React, { useContext } from 'react';
import { HiMenu } from 'react-icons/hi';
import { IoPeopleOutline, IoSearch } from 'react-icons/io5';
import { PiBellSimpleRinging, PiToolboxLight } from 'react-icons/pi';
import { FaRegHeart } from 'react-icons/fa';
import { Datacontext } from '../Context/Datacontext';

function Navbar() {
  const { toggle, toggles, change, heart, showcart, toggleAuth } = useContext(Datacontext);

  return (
    <div className="bg-white shadow-lg p-4 fixed w-full z-20">
      <div className="flex justify-between">
        <div className="flex gap-2 items-center">
          <div onClick={toggle}><HiMenu className="text-2xl cursor-pointer" /></div>
          <img src="/ZANDO.png" className="w-15" alt="ZANDO" />
        </div>
        <div className="flex gap-3 items-center">
          <IoSearch className="text-xl cursor-pointer" onClick={toggles} />
          <PiBellSimpleRinging className="text-xl cursor-pointer" onClick={change} />
          <FaRegHeart className="text-xl cursor-pointer" onClick={heart} />
          <PiToolboxLight className="text-xl cursor-pointer" onClick={showcart} />
          <IoPeopleOutline className="text-xl cursor-pointer" onClick={toggleAuth} />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
