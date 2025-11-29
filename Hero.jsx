// import React,{useState,createContext, useContext} from 'react'
// import { HiMenu } from 'react-icons/hi'
// import { IoCloseOutline, IoPeopleOutline, IoSearch } from 'react-icons/io5';
// import { PiBellSimpleRinging, PiToolboxLight } from 'react-icons/pi';
// import { FaRegHeart } from 'react-icons/fa';
// import { Datacontext } from '../Context/Datacontext';
// function Hero() {
//     const [tab, setTab] = useState("login");
//     const { isopen, toggle, issearch, toggles,change,isring,isheart,heart,iscart,showcart,isAuth,toggleAuth} = useContext(Datacontext);
//   return (
//     <div >
//     <div className='relative '>
//         <div className='bg-white shadow-lg p-4 fixed'>
//             <div className='flex justify-between'>
//                 <div className=' w-50 flex gap-2'>
//                     <div onClick={toggle}><HiMenu className='text-2xl'/></div>
//                     <div className='flex justify-center items-center'><img src="/ZANDO.png" className='w-15' alt="ZANDO.png" /></div>
//                 </div>
//                 <div className=' w-50 flex justify-center'> 
//                     <div className='flex justify-center items-center gap-3 -ms-7'> 
//                         <div onClick={toggles}>
//                             <IoSearch className='text-xl text-gray-800'/>
//                         </div>
//                         <div onClick={change}>
//                             <PiBellSimpleRinging className='text-xl text-gray-800'/>
//                         </div>
//                         <div onClick={heart}>
//                             <FaRegHeart  className='text-xl text-gray-800'/>
//                         </div>
//                         <div className='relative'>
//                             <div onClick={showcart}>
//                                 <PiToolboxLight className='text-xl text-gray-800'/>
//                             </div>
//                             <div className='absolute -top-1 -right-1 bg-red-500 text-white rounded-full h-3 w-3 flex items-center justify-center font-serif text-sm'> 0</div>
//                         </div>
//                         <div onClick={toggleAuth}>
//                             <IoPeopleOutline className='text-xl text-gray-800 cursor-pointer' />
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//         {/* Menu */}
//             <div className={`bg-gray-100 shadow-lg w-full h-[550px] absolute z-10 top-0 transition-all duration-550 ${isopen ? "right-0":"right-full"}`}>
//                 <div onClick={toggle} className='hover:bg-gray-200 transition-all w-9 h-10 mt-3 ml-3 flex justify-center items-center rounded-full  relative'><IoCloseOutline className='text-4xl text-gray-600  absolute'/></div>
//             </div>
//             {isopen && (
//                 <div 
//                     className="fixed inset-0  bg-opacity-50 z-40 bg-gray-100 w-full h-50 mt-140"
//                     onClick={toggles}>  
//                 </div>
//             )}
//           <div 
//             //Search
//             className={`bg-white shadow-lg absolute w-full transition-transform  right-0  duration-500  h-auto
//             ${issearch ? "translate-y-0" : "-translate-y-full"}`}>
//            <div onClick={toggles}>
//                 <IoCloseOutline className="text-3xl right-5 mt-4 absolute" />
//                 <div className="flex items-center gap-2 my-10 p-4 border-b text-gray-400">
//                     <div className="   w-full pb-2">
//                         What are you searching for?
//                     </div>
//                     <div className="relative">
//                         <IoSearch className="text-xl mr-15 text-black "/>
//                     </div>
//                 </div>
//             </div>
//             {isopen && (
//                 <div className="fixed inset-0  bg-opacity-50 z-10" onClick={toggle}></div>
//             )}
//         </div>
//         {/* Rigning */}
//         <div className={`fixed top-0 w-full h-screen bg-white z-50 overflow-y-auto transition-all duration-500 ${isring ? "right-0" : "-right-full"}`}>
//             <div  className="relative bg-gray-100">
//                 <div className='flex '>
//                     <div className="p-4 fixed z-50 w-full shadow-lg font-bold text-gray-900 bg-white">
//                         <div>Notification</div>
//                         <div onClick={change}><IoCloseOutline className="text-3xl mt-3 right-5 top-0 absolute" /></div>
//                     </div>
//                 </div>
//                 <div className='mt-25 p-4 flex'>
//                     <div><PiBellSimpleRinging className='text-2xl mt-1 text-gray-800 '/></div> &emsp;
//                     <div className='text-2xl font-bold'>👋  Welcome to Zando!</div>
//                 </div>
//                 <div className='p-4'>
//                     <img src="/zan1.png" alt="" />
//                     <p className='font-small text-gray-800'>Register your account and get an instant $5 Off Voucher. Contact our customer service for more info. Happy Shopping!</p>
//                     <button className='flex justify-center items-center  text-white bg-black p-2.5 mt-3 rounded  w-full font-bold'>Register Now</button>
//                     <div className='border-b mt-3 border-gray-300'></div>
//                 </div>
//             </div>
//             <div  className="relative bg-gray-100">
//                 <div className='mt-7 p-4 flex'>
//                     <div><PiBellSimpleRinging className='text-2xl mt-1 text-gray-800 '/></div> &emsp;
//                     <div className='text-2xl font-bold'>👋  Exclusive Savings on the Latest Styles</div>
//                 </div>
//                 <div className='p-4'>
//                     <img src="/zan2.jpg" alt="" />
//                     <p className='font-small text-gray-800'>Be the first to own the latest styles! Our new arrivals are here with an exclusive discount up to 50% OFF. Shop now only on ZANDO APP! 🛍️</p>
//                     <div className='flex gap-3'>
//                         <button className='flex justify-center items-center w-45  font-bold text-white bg-black p-2.5 mt-3 rounded  '>SHOP WOMEN</button>
//                         <button className='flex justify-center items-center w-45  font-bold text-white bg-black p-2.5 mt-3 rounded  '>SHOP MEN</button>
//                     </div>
//                     <div className='border-b mt-3 border-gray-300'></div>
//                 </div>
//             </div>
//         </div>
//         {/* heart */}


//     </div>
//     <div  className="fixed top-0 left-0 w-full h-screen overflow-hidden z-50 pointer-events-none">
//         {/* Slide Panel (Yes interaction) */}
//         <div className={`absolute top-0 right-0 w-full h-full bg-white transition-transform duration-500 pointer-events-auto
//             ${isheart ? "translate-y-0" : "translate-y-full"}
//         `}>
//             {/* Close Button */}
//             <div onClick={heart}>
//                 <IoCloseOutline className="text-3xl mt-3 right-5 top-0 absolute cursor-pointer" />
//             </div>
//             {/* Content stays center */}
//             <div className="pt-40 p-4 text-center">
//                 <h1 className="text-xl font-bold">
//                     Aww ..Snap. Your wish list is empty!
//                 </h1>
//                 <p className="text-sm mt-2">
//                     Check out our latest arrivals and stay up to date with our latest styles!
//                 </p>
//                 <div className='mt-10'>
//                     <a  className='bg-black  rounded  p-3 text-white font-bold'>Start Shopping</a>
//                 </div>
//             </div>
//         </div>
//     </div>
//     {/* Add To CARD */}
//     <div className={`bg-white top-0 absolute w-full transition-transform  right-0  duration-500  h-full ${iscart ? "translate-x-0" : "translate-x-full"}`}>
//         <div className='p-5  flex justify-end  border-b border-b-gray-200'>
//             <div onClick={heart} >
//                 <FaRegHeart  className='text-xl text-gray-800 right-0 top-0'/>
//             </div>
//             <div onClick={showcart}>
//                 <IoCloseOutline className="text-3xl mt-3 left-5 top-0 absolute cursor-pointer overflow-hidden" />
//             </div>
//         </div>
//         <div className='text-center'>
//             <h1 className='text-2xl font-bold mt-5'>Your bag is empty</h1>
//             <p className='p-7'>Check out our latest arrivals stay up-to-date with latest styles</p>
//             <h1 className='text-2xl font-eng'>Start shopping</h1>
//         </div>
        
//         <div className='flex justify-center items-center'>
//             <div className='mt-5'>
//                 <div><button className='bg-black text-white text-xl font-eng rounded p-2 px-25 mb-3'>Shop Women</button></div>
//                 <div><button className='bg-black text-white text-xl font-eng rounded p-2 px-30'>Shop men</button></div>
//             </div>
//         </div>
//     </div>
//     {/* Register and login */}
//         {/* AUTH (Login & Register) */}
//     {/* AUTH (Login & Register) */}
//     <div className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-40
//         flex justify-center items-center z-50 transition-all duration-500
//         ${isAuth ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
//     `}>
//     <div className='bg-white w-80 p-5 rounded-lg shadow-lg relative'>

//         {/* Close */}
//         <IoCloseOutline
//             onClick={toggleAuth}
//             className='text-3xl absolute right-3 top-3 cursor-pointer'
//         />

//         {/* Tabs */}
//         <div className='flex justify-between border-b pb-2 mb-4'>
//             <button
//                 onClick={() => setTab("login")}
//                 className={`${tab === "login" ? "font-bold text-black" : "text-gray-500"}`}
//             >
//                 Login
//             </button>

//             <button
//                 onClick={() => setTab("register")}
//                 className={`${tab === "register" ? "font-bold text-black" : "text-gray-500"}`}
//             >
//                 Register
//             </button>
//         </div>

//         {/* Login Form */}
//         {tab === "login" && (
//             <div>
//                 <input
//                     type="email"
//                     placeholder="Email"
//                     className='border p-2 w-full rounded mb-3'
//                 />
//                 <input
//                     type="password"
//                     placeholder="Password"
//                     className='border p-2 w-full rounded mb-3'
//                 />

//                 <button className='bg-black text-white w-full p-2 rounded font-bold'>
//                     Login
//                 </button>
//             </div>
//         )}

//         {/* Register Form */}
//         {tab === "register" && (
//             <div>
//                 <input
//                     type="text"
//                     placeholder="Full Name"
//                     className='border p-2 w-full rounded mb-3'
//                 />
//                 <input
//                     type="email"
//                     placeholder="Email"
//                     className='border p-2 w-full rounded mb-3'
//                 />
//                 <input
//                     type="password"
//                     placeholder="Password"
//                     className='border p-2 w-full rounded mb-3'
//                 />

//                 <button className='bg-black text-white w-full p-2 rounded font-bold'>
//                     Register
//                 </button>
//             </div>
//         )}
//     </div>
// </div>




//     </div>
//   )
// }

// export default Hero
