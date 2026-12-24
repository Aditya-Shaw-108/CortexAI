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
import { ToastContainer } from 'react-toastify';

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

  <ToastContainer
    position="top-center"
    autoClose={2000}
    hideProgressBar={false}
    newestOnTop
    closeOnClick={false}
    rtl={false}
    pauseOnFocusLoss={false}
    draggable
    pauseOnHover={false}
    theme="dark"
    // transition={Bounce}
    />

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