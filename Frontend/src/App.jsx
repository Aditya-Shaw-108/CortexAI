import React from 'react'
import {Routes,Route} from 'react-router-dom'

import Auth from './pages/Auth/Auth'
import Homepg from './pages/Home/Homepg'



const App = ()=>{
  return <>

  <Routes>
    <Route path='/auth' element={<Auth />}></Route>
    <Route path='/' element={<Homepg />}></Route>
  </Routes>
  
  </>
}

export default App