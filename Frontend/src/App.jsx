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
  const convoId = useSelector(state => state.conversation.convoID)
  const link = `/${convoId}` 

  useEffect(()=>{
    async function getdata(){
        const data = await getCurrentUser()
        dispatch(setUserdata(data))
        dispatch(setLoading(false))
    }
    getdata();
  },[dispatch])

  console.log("this is link",link)

  return <>

  <Routes>
    <Route path='/auth' element={<Auth />}></Route>

    {/* <Route element={<ProtectedRoute />}><Route path='/:convoId' element={<Homepg />} /></Route> */}


    <Route element={<ProtectedRoute />}>
      <Route path='/' element={<Homepg />} />
      <Route path='/:convoId' element={<Homepg />} />
    </Route>

  </Routes>
  
  </>
}

export default App