import React from 'react'
import Link from 'next/link'

const navbar = () => {
  return (
    <nav className='h-16 flex justify-between bg-purple-700 px-3 text-white '>
        <div className="logo text-2xl font-bold m-5">
             <Link href="/">BitLinks</Link>
        </div>
        <ul className='flex justify-center items-center gap-10'>
           <Link className='cursor-pointer' href="/"><li>Home</li></Link>
           <Link className='cursor-pointer' href="/about"><li>About</li></Link>
           <Link className='cursor-pointer' href="/contact"><li>Contact</li></Link>
           <Link className='cursor-pointer' href="/generate"><li>generate</li></Link>
           <li className='flex gap-4'>
            <Link  href="/generate"><button className='bg-purple-500 shadow rounded-lg p-3 py-1.5 font-bold cursor-pointer'>Try Now</button></Link>
            <Link className='cursor-pointer' href="/github"><button className='bg-purple-500 shadow rounded-lg p-3 py-1.5 font-bold cursor-pointer'>Github</button></Link>
           </li>
        </ul>
    </nav>
  )
}

export default navbar
