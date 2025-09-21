import React, { useRef } from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
//
import Stair from './component/common/Stair'
import Navbar from './component/Navigation/Navbar'
import FullscreenNav from './component/Navigation/FullscreenNav'
const App = () => {

  return (
    <div className='text-white overflow-x-hidden'>
     <Navbar/>
     <FullscreenNav/>
    <BrowserRouter>
     <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/agence' element={<Agence/>}></Route>
        <Route  path='/projects' element={<Projects/>}> </Route>

     </Routes>

      </BrowserRouter>
    </div>
  )
}

export default App
