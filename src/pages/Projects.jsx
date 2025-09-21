import React from 'react'
import ProjectCard from '../component/project/ProjectCard'
import { useGSAP  } from '@gsap/react'
import gsap from 'gsap'

import { ScrollToPlugin, ScrollTrigger } from 'gsap/all'
const Projects = () => {
  const card=[{
    img1:'https://k72.ca/uploads/caseStudies/BAnQ_100TEMPS/100temps_Thumbnail-1280x960.jpg',
    img2:'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'
  },{
    img1:'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
    img2:'https://k72.ca/uploads/caseStudies/Opto_Reseau_Brand/opto_thumbnail2-1280x960.jpg'
  },{
    img1:'https://k72.ca/uploads/caseStudies/A_table/thumbnailimage_atable2-1280x960.jpg',
    img2:'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
  },{
    img1:'https://k72.ca/uploads/caseStudies/BAnQ_100TEMPS/100temps_Thumbnail-1280x960.jpg',
    img2:'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg'
  },
]
gsap.registerPlugin(ScrollTrigger)
useGSAP(function(){
  gsap.from('.hero',{
    height:0,
    stagger:{
      amount:1
    },
   scrollTrigger:{
    trigger:'.lol',
    markers:true,
    start:'top 100%',
    end:'top -150%',
    scrub:true,
   }
  })
})
  return (
    <div className='text-black lg:p-0  mb-[50vh]  bg-white'>
     <div className='bg-white lg:pt-[40vh] pt-[45vh]'>
      <h2 className='font-[font2] lg:text-[9.5vw]  text-7xl lg:pl-10 pl-4 uppercase'>Projets</h2>
     </div>
     <div className='lol lg:-mt-8 '>
  { card.map(function(elem,idx){
    return  <div key={idx} className='hero  w-full  h-[450px] bg-white flex lg:flex-row flex-col lg:gap-4 g-2 p-3'>
       <ProjectCard image1={elem.img1} image2={elem.img2}/></div>
  })
}
      
     </div>
   
    </div>
  )
}

export default Projects
