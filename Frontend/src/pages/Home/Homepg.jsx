import React from 'react'
import styles from './Homepg.module.css'
import { useSelector } from 'react-redux';
import Sidebar from '../../components/Sidebar/Sidebar';
import ChatArea from '../../components/ChatArea/ChatArea/ChatArea';
import Artifact from '../../components/Artifact/Artifact';

const Homepg = () => {
  const {userData} = useSelector(state=>state.user)
  // console.log(userData?.user)
  //   console.log(userData?.user?.name)

  return (
    <div className={styles['Home-pg-container']}>
      <Sidebar />
      <ChatArea/>
      <Artifact />
    </div>
  )
}

export default Homepg;
