// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ isAuthenticated, handleLogout }) => {
  return (
    <>
    <div className=' flex flex-row bg-blue-900 justify-between items-center'>
     <div className='flex flex-row items-center p-2 gap-3'>
                        <img src="https://th.bing.com/th?q=Community+Aid+Post+Icon&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&pid=InlineBlock&rm=3&mkt=en-WW&cc=KE&setlang=en&adlt=moderate&t=1&mw=247" alt="" 
                             className=" bg-cover bg-center h-[9vh] "
                                     />
             <h1 className="text-white font-bold text-lg cursor-default">CIVIC <br /> <p className="text-green-400">NOTICE</p></h1>
        </div>
    
      <div className="flex flex-row item-center p-2 gap-3 text-white">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/about" className="hover:underline">About</Link>
        <Link to="/notices" className="hover:underline">Notices</Link>
       </div>
       <div>
        {isAuthenticated ? (
          <button onClick={handleLogout} className="flex flex-row item-center p-2 gap-3 text-white bg-blue-400 hover:bg-blue-800 rounded mr-4">
            Logout
          </button>
        ) : (
          <Link to="/signin" className="flex flex-row item-center p-2 gap-3 text-white bg-bule-400 hover:bg-blue-600 rounded mr-4">
           Sign In
          </Link>
        )}
      </div>
    </div>
   </>
  );
};

export default Navbar;
