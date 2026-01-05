import React, { useState } from 'react'
import { Navigate } from 'react-router-dom';
import { Link  } from 'react-router-dom';

const Header = () => {

  const loggeduser = JSON.parse(localStorage.getItem("user"));

      const handleLogOut = () => {
        localStorage.clear("")
        console.log("user logged out")
        Navigate("/login")
    }
  return (
<>
    {/* Header */}

<div className='flex flex-row z-50 h-20 border-white  w-full md:px-20 justify-between ' >
 
  <Link to={'/'}>
 <img src="/logo.png" alt="logo img" className='md:w-50 md:h-50 w-30 h-30 -mt-5 md:-mt-10' /></Link>

  <div className='flex flex-row space-x-2 p-4  text-white items-end'>
 
    <select className='ring ring-gray-400 text-white bg-gray-900 cursor-pointer md:px-5 md:py-2 px-3 py-1 '>
       <option value="hindi">English</option>
      <option value="hindi">Hindi</option>
      <option value="french">French</option>
      
    </select>



    {!loggeduser && (
      <div className='flex flex-row gap-2 '>
<Link to="/login">
<button className='whitespace-nowrap md:px-5 md:py-2 px-2 py-1 bg-red-500 cursor-pointer rounded-sm' >Sign In</button>
</Link>
<Link to="/signup">
<button className='whitespace-nowrap md:px-5 md:py-2 px-3 py-1 bg-red-500 cursor-pointer rounded-sm' >Sign up</button>
</Link></div>
)}
{loggeduser && (
  <div className='flex flex-row gap-2 '>
      <Link to="/user">
<button className='whitespace-nowrap md:px-5 md:py-2 px-3 py-1 bg-red-500 cursor-pointer rounded-sm' >User</button>
</Link>
<Link to="/login">
<button onClick={handleLogOut} className='whitespace-nowrap md:px-5 md:py-2 p-1 bg-red-500 cursor-pointer rounded-sm' >Log Out</button>
</Link>
</div>
)}
</div>
</div>


</>
  )
}

export default Header



