import React from 'react'

const Footer = () => {
  return (
    <div className='flex flex-col justify-center bg-black pb-5 text-[#808080] gap-10 px-5 pt-5 md:px-20'>
       <p>Questions? Call 000-800-919-1743</p>

<div className='grid lg:grid-cols-4 md:grid-cols-4 text-sm gap-4'>
<ul className='flex flex-col  gap-4'>
    <li>FAQ</li>
    <li>Investor Relations</li>
    <li>Privacy</li>
    <li>Speed Test</li>
</ul>
<ul className='flex flex-col gap-4'>
    <li>Help Centre</li>
    <li>Jobs</li>
    <li>Cookie Preferences</li>
    <li>Legal Notices</li>
</ul>
<ul className='flex flex-col gap-4'>
    <li>Account</li>
    <li>Ways to Watch</li>
    <li>Corporate Information</li>
    <li>Only on Netflix</li>
</ul>
<ul className='flex flex-col gap-4'>
    <li>Media Centre</li>
    <li>Terms of Use</li>
    <li>Contact Us</li>
 
</ul>
</div>
<div >
 <select className='ring ring-[#808080] text-[#808080]  px-5 py-2'>
       <option value="hindi">English</option>
      <option value="hindi">Hindi</option>
    </select>
</div>
<p className='text-sm text-[#808080]'>Netflix India</p>
<p className='text-sm text-[#808080]'>This page is protected by Google reCAPTCHA to ensure you're not a bot. </p>
           </div>
  )
}

export default Footer