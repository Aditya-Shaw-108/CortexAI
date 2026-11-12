import React from 'react'
import { Navigate,Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

const ProtectedRoute = ()=>{

    const {loading,userData} = useSelector(state=>state.user)

    if(loading) return <h2>Checking authentication...</h2>

    if(!userData) return <Navigate to="/auth" replace />;

    return <Outlet />
}

export default ProtectedRoute


