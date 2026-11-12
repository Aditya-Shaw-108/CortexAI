import React from 'react'
import styles from './Homepg.module.css'
import { useSelector } from 'react-redux';

const Homepg = () => {
  const {userData} = useSelector(state=>state.user)
  // console.log(userData?.user)
  //   console.log(userData?.user?.name)

  return (
    <div className={styles['Home-pg-container']}>
        <h1>Hello {userData?.user?.name}</h1>
    </div>
  )
}

export default Homepg
