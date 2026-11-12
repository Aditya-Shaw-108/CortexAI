import React from 'react'
import {Routes,Route} from 'react-router-dom'

import Auth from './pages/Auth/Auth'
import Homepg from './pages/Home/Homepg'
import getCurrentUser from './features/getCurrentUser' 
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setUserdata , setLoading } from './redux/userSlice'
import { useSelector } from 'react-redux';
import ProtectedRoute from './components/ProtectedRoute'


const App = ()=>{

  const dispatch = useDispatch()

  useEffect(()=>{
    async function getdata(){
        const data = await getCurrentUser()
        dispatch(setUserdata(data))
        dispatch(setLoading(false))
    }
    getdata();
  },[dispatch])
  
  
  // const {userData} = useSelector(state=>state.user)



  return <>

  <Routes>
    <Route path='/auth' element={<Auth />}></Route>

    <Route element={<ProtectedRoute />}><Route path="/" element={<Homepg />} /></Route>

  </Routes>
  
  </>
}

export default App