import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-indigo-900 py-2 flex justify-between text-white'>
        <div className='mx-4 text-xl'><span>iTask</span></div>
        <ul className='list-none flex gap-4 mx-4  '>   
        <li className=''>Home</li>
        <li>Your todos</li>
     </ul>
    </div>
  )
}

export default Navbar
