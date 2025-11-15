import React from 'react'

const Navbar = () => {
  return (
    <nav className={`p-3 flex justify-around items-center bg-indigo-950 text-white`}>
      <div className="text-2xl cursor-pointer">Taskery</div>
      <ul className="flex justify-center items-center gap-3">
          <li className='cursor-pointer  px-3 rounded-2xl hover:bg-gray-900 transition-all duration-100'>Home</li>
          <li className='cursor-pointer px-3 rounded-2xl hover:bg-gray-900 transition-all duration-100'>Your Tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar
