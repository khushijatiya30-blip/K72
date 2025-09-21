import React from 'react'

const ProjectCard = (props) => {
  return (
    <>
       
        <div className='group relative lg:w-1/2 we-full transition-all rounded-none hover:rounded-4xl overflow-hidden h-full bg-white '>
        <img className='h-full  shrink-0 w-full object-cover' src={props.image1} alt="" />
       <div className='opacity-0  transition-all group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/40'>
        <h2 className='uppercase text-5xl font-[font1] border-4 pt-2 pb-1 px-3 text-white border-white rounded-3xl'>vior le projet</h2> 
        </div>
        </div>         
        <div className='group relative lg:w-1/2 we-full transition-all rounded-none hover:rounded-4xl overflow-hidden h-full bg-white '>
        <img className='h-full  shrink-0  w-full object-cover' src={props.image2} alt="" />
       <div className='opacity-0  transition-all group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/40'>
        <h2 className='uppercase text-5xl font-[font1] border-4 pt-2 pb-1 px-3 text-white border-white rounded-3xl'>vior le projet</h2> 
        </div>
        </div>
      </>
    
  )
}

export default ProjectCard
