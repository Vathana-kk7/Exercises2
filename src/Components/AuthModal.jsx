import React, { useState, useContext } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import { Datacontext } from '../Context/Datacontext';

function AuthModal() {
  const { isAuth, toggleAuth } = useContext(Datacontext);
  const [tab, setTab] = useState("login");

  return (
    <div className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-40
      flex justify-center items-center z-50 transition-all duration-500
      ${isAuth ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <div className="bg-white w-80 p-5 rounded-lg shadow-lg relative">
        <IoCloseOutline onClick={toggleAuth} className="text-3xl absolute right-3 top-3 cursor-pointer" />

        <div className="flex justify-between border-b pb-2 mb-4">
          <button onClick={() => setTab("login")} className={`${tab === "login" ? "font-bold text-black" : "text-gray-500"}`}>Login</button>
          <button onClick={() => setTab("register")} className={`${tab === "register" ? "font-bold text-black" : "text-gray-500"}`}>Register</button>
        </div>

        {tab === "login" && (
          <div>
            <input type="email" placeholder="Email" className="border p-2 w-full rounded mb-3" />
            <input type="password" placeholder="Password" className="border p-2 w-full rounded mb-3" />
            <button className="bg-black text-white w-full p-2 rounded font-bold">Login</button>
          </div>
        )}

        {tab === "register" && (
          <div>
            <input type="text" placeholder="Full Name" className="border p-2 w-full rounded mb-3" />
            <input type="email" placeholder="Email" className="border p-2 w-full rounded mb-3" />
            <input type="password" placeholder="Password" className="border p-2 w-full rounded mb-3" />
            <button className="bg-black text-white w-full p-2 rounded font-bold">Register</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AuthModal;
