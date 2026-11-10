import React from 'react'
import styles from './Auth.module.css'
import googlelogin from '../../services/auth'
import api from '../../../utils/axios'

const Auth = ()=>{

    async function handleLogin (){
        try{
            const {idToken} = await googlelogin();
            const token = idToken;
            console.log("1ai=============>" ,token)
            const response = await api.post('http://localhost:8000/api/auth/login',{
                token:idToken
            })
            console.log(response.data)
        }catch(err){
            console.log(`error occured while calling google login`, err)
        }

    }
    return (
        <div className={styles['Auth-pg-container']}>
            <h1>hello auth</h1>
            <button onClick={handleLogin}>Continue with Google</button>
        </div>
    )
}

export default Auth