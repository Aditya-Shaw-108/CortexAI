import React, { useDebugValue, useEffect } from 'react'
import styles from './Auth.module.css'
import googlelogin from '../../services/auth'
import api from '../../../utils/axios'
import { FcGoogle } from "react-icons/fc";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setUserdata } from '../../redux/userSlice'

const Auth = ()=>{

    const {userData} = useSelector(state=>state.user)
    // console.log(userData)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        if (userData) {
            navigate('/', { replace: true });
        }
    }, [userData, navigate]);

    async function handleLogin (){
        try{
            const {idToken} = await googlelogin();
            const response = await api.post('/auth/login',{
                token:idToken
            })
            //  console.log(response.data)
              
              dispatch(setUserdata(response.data))
               navigate('/')
        
        }catch(err){
            console.log(`error occured while calling google login`, err)
        }

    }
    return (
        <div className={styles['Auth-pg-container']}>
            <div className={styles['Auth-pg-container-login-card']}>
                <h1 className={styles['Auth-pg-container-login-card-h1']} >Welcome to CortexAI</h1>
                <p className={styles['Auth-pg-container-login-card-p']}>Please Login to continue using the app</p>
                <button className={styles['Auth-pg-container-login-card-btn']} onClick={handleLogin}> <span><FcGoogle /></span> Continue with Google</button>
            </div>
        </div>
    )
}

export default Auth