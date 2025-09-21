import React from 'react'
import { Link } from 'react-router-dom'
const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex justify-center gap-4 pb-4 mt-5'>
      <p className='absolute lg:w-80 w-70 font-[font1]  lg:text-1xl text-base lg:right-10 right-0 lg:bottom-34 bottom-25 lg:leading-relaxed leading-tight' >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Lorem ipsum dolor, sit amet consectetur adipisicing elit. Earum optio sed animi eaque alias perspiciatis ipsa excepturi, tempore voluptas sit aperiam repellendus sapiente. Eius reiciendis, repellendus nisi et repellat incidunt quisquam explicabo vero nemo tempora quae cupiditate provident veniam doloremque eum ab cum? Laboriosam consectetur harum itaque </p>
    <div className=' flex items-center border-3  border-white hover:border-[#D3FD50] hover:text-[#D3FD50] rounded-full' >
      <Link to='/projects' className='text-[5vw] uppercase   px-6 pt-0  '>Projects</Link></div>
      <div className=' flex items-center border-3  border-white hover:border-[#D3FD50] hover:text-[#D3FD50] rounded-full'>
      <Link to='/agence' className='text-[5vw] uppercase   px-6 pt-0 '>Agence</Link>
    </div></div>
  )
}

export default HomeBottomText
