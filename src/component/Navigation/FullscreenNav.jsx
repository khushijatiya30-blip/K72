import { useGSAP } from '@gsap/react'
import React, { useContext, useRef } from 'react'
import gsap from 'gsap'
import {NavbarContext} from '../../context/NavContext'
const FullscreenNav = () => { 
 const fullScreenNav = useRef(null)
 const fullScreenRef = useRef(null)
 const [navOpen,setNavOpen] = useContext(NavbarContext)

 function gsapAnimation(){
   const tl=gsap.timeline()
    tl.to('.fullscreennav',{
     display:'block'
    })   
tl.to('.stairing',{  
 delay:0.2,
  height:'100%',   
  stagger:{
    amount:-0.2
  } 
})
 tl.to('.link',{
  opacity:1,
  rotateX:0,
stagger:{
  amount:0.2
}
 })
 tl.to('.navlink',{
  opacity:1
 })
 }
   
  function gsapAnimationReverse(){

   const tl=gsap.timeline()  
    tl.to('.link',{
  opacity:0,
  rotateX:90,
stagger:{
  amount:0.1
}
 }) 
tl.to('.stairing',{  

  height:0,   
  stagger:{
    amount:-0.1
  } 
})

 tl.to('.navlink',{
  opacity:0
 })
  tl.to('.fullscreennav',{
     display:'none'
    })
 }
 
 useGSAP(function(){
 
  if(navOpen){
   
    gsapAnimation()
  }else{
    
    gsapAnimationReverse()
  }
  },[navOpen])
  return (
    <div ref={fullScreenRef} id="fullScreen" className='fullscreennav h-screen w-full absolute overflow-hidden z-50 '>
      <div className='h-screen w-full fixed'>
        <div className='h-full w-full flex '>
        <div className= 'stairing h-full w-1/5 bg-black'></div>
         <div className=' stairing h-full w-1/5 bg-black'></div>
          <div className=' stairing h-full w-1/5 bg-black'></div>
           <div className=' stairing h-full w-1/5 bg-black'></div>
            <div className= 'stairing h-full w-1/5 bg-black'></div>            
      </div>
      </div>
     <div ref={fullScreenNav} className='relative'>
       <div className='navlink flex w-full justify-between items-start p-5'> <div className='w-40'>
          <svg className='lg:w-full w-20' xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 103 44">
                      <path fill='white' fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                    </svg>
    </div>
    <div onClick={()=>{
      setNavOpen(false)
    }} className=' cursor-pointer lg:h-30 h-20 lg:w-30 w-20  relative'>
      <div className='lg:h-42 h-28 w-1  -rotate-45 origin-top absolute bg-white'></div>
       <div className='lg:h-42 h-28  w-1 rotate-45  right-0 origin-top absolute bg-white'></div>
    </div>
    </div>
      <div className="lg:py-1 py-30 " >
      
        <div className="link origin-top relative  border-y-1  ">
          <h1 className='font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>project</h1>
          <div className='movelink absolute flex top-0 bg-lime-300 text-black  '>
            <div className=' movex flex items-center '>
            <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2  uppercase'>Pour Tout Voir</h2> 
        
             <img className='lg:h-20 h-12 rounded-full shrink-0  lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
             <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>Pour Tout Voir</h2>
            <img className='lg:h-20 h-12 rounded-full shrink-0 lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
          </div>
            <div className=' movex flex items-center '>
            <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2  uppercase'>Pour Tout Voir</h2> 
        
             <img className='lg:h-20 h-12 rounded-full shrink-0  lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
             <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>Pour Tout Voir</h2>
            <img className='lg:h-20 h-12 rounded-full shrink-0 lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
          </div>
          
          
          </div>
        </div>  <div className="link origin-top relative  border-y-1  ">
          <h1 className='font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>project</h1>
          <div className='movelink absolute flex top-0 bg-lime-300 text-black  '>
            <div className=' movex flex items-center '>
            <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2  uppercase'>Pour Tout Voir</h2> 
        
             <img className='lg:h-20 h-12 rounded-full shrink-0  lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
             <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>Pour Tout Voir</h2>
            <img className='lg:h-20 h-12 rounded-full shrink-0 lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
          </div>
            <div className=' movex flex items-center '>
            <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2  uppercase'>Pour Tout Voir</h2> 
        
             <img className='lg:h-20 h-12 rounded-full shrink-0  lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
             <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>Pour Tout Voir</h2>
            <img className='lg:h-20 h-12 rounded-full shrink-0 lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
          </div>
          
          
          </div>
        </div>  <div className="link origin-top relative  border-y-1  ">
          <h1 className='font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>project</h1>
          <div className='movelink absolute flex top-0 bg-lime-300 text-black  '>
            <div className=' movex flex items-center '>
            <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2  uppercase'>Pour Tout Voir</h2> 
        
             <img className='lg:h-20 h-12 rounded-full shrink-0  lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
             <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>Pour Tout Voir</h2>
            <img className='lg:h-20 h-12 rounded-full shrink-0 lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
          </div>
            <div className=' movex flex items-center '>
            <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2  uppercase'>Pour Tout Voir</h2> 
        
             <img className='lg:h-20 h-12 rounded-full shrink-0  lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
             <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>Pour Tout Voir</h2>
            <img className='lg:h-20 h-12 rounded-full shrink-0 lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
          </div>
          
          
          </div>
        </div>  <div className="link origin-top relative  border-y-1  ">
          <h1 className='font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>project</h1>
          <div className='movelink absolute flex top-0 bg-lime-300 text-black  '>
            <div className=' movex flex items-center '>
            <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2  uppercase'>Pour Tout Voir</h2> 
        
             <img className='lg:h-20 h-12 rounded-full shrink-0  lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
             <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>Pour Tout Voir</h2>
            <img className='lg:h-20 h-12 rounded-full shrink-0 lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
          </div>
            <div className=' movex flex items-center '>
            <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2  uppercase'>Pour Tout Voir</h2> 
        
             <img className='lg:h-20 h-12 rounded-full shrink-0  lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
             <h2 className=' whitespace-nowrap font-[font2] text-[8vw] text-center lg:leading-[0.8] leading:[1] lg:pt-4 pt-2 uppercase'>Pour Tout Voir</h2>
            <img className='lg:h-20 h-12 rounded-full shrink-0 lg:w-60 w-42 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
          </div>
          
          
          </div>
        </div>
        
     
        
       
      </div>
      </div>
    </div>
  )
}

export default FullscreenNav
