import React from 'react'

const Nav = () => {
  return (
    <div className='w-full h-18 shadow-md px-10 flex items-center justify-between' >
      <h1 className='font-bold text-xl' >EduKyu</h1>
      <div className=' text-white bg-purple-800 rounded-md px-4 py-1 leading-tight  ' >Find A <br />Program</div>
      <div className='menu ' >
        {["Succeed", "About", "Enterpise Solutions", "Resources", "Pricing"].map((item) =>
          <li className='list-none inline-block mx-4 cursor-pointer' key={item} >{item}</li>
        )}
      </div>
      <div>Register Now!</div>
    </div>
  )
}

export default Nav