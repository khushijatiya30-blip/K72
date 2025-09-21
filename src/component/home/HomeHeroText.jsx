import React from 'react'
import Vedio from './Vedio'

const HomeHeroText = () => {
  return (
    <div className='text-[font1]  mt-50 lg:mt-20 text-center'>
    <div className='text-[9vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[11vw]'> L'étincelle</div>
    <div className='text-[9vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[11vw]'>qui 
               <div className='h-[7vw] w-[12vw] lg:mt-4 mt-1 overflow-hidden rounded-full'>
<Vedio/></div>génère</div>    
    <div className='text-[9vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[11vw]'>la créativité</div>

    </div>
  )
}

export default HomeHeroText
