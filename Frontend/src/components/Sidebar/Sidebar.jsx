import React from 'react'
import styles from './Sidebar.module.css'
import { BsLayoutSidebar } from "react-icons/bs";
import { FaPlus } from "react-icons/fa6";
import { CiChat1 } from "react-icons/ci";
import { FaUser } from "react-icons/fa";
import { RiCoinsFill } from "react-icons/ri";
import { IoLogOutOutline } from "react-icons/io5";
import { useEffect,useState } from 'react';
import getConversations from '../../features/getConversations';
import {setConversations,addConversation} from '../../redux/conversationSlice';
import createConversation from '../../features/createConversation';
import { useDispatch ,useSelector } from 'react-redux';


const Sidebar = ()=>{

    const dispatch = useDispatch();

    const conversations = useSelector(
        (state) => state.conversation.conversations
    );

    useEffect(()=>{
         const fetchConvo= async()=>{
            try {
            const data = await getConversations();
            dispatch(setConversations(data.convo));
        } catch (err) {
            console.log(err);
        }
         }
         fetchConvo()
    },[])

    const handleNewChat = async()=>{
        try{
            const data = await createConversation()
            dispatch(addConversation(data.convo))

            // console.log(conversations)
        }catch (err) {
            console.log(err);
        }
    }

    return<>
    <div className={styles['sidebar-container']}>

        <div className={styles['sidebar-container-topmost-appNameDisplay']}>
            <BsLayoutSidebar />
            <h2>CortexAI</h2>
            <span>free</span>
        </div>

        <div className={styles['sidebar-container-newChat-btn']} onClick={handleNewChat}>
            <FaPlus />
            <p>New Chat</p>
        </div>

        <div className={styles['sidebar-container-convo-container']}>
            <span>Recent</span>

            {/* <div className={styles['sidebar-container-convo-container-convos']}>
            <CiChat1 />
            <p>New Chat</p>
            
            </div> */}

            {conversations.map((convo,idx)=>(
                <div key={idx} className={styles['sidebar-container-convo-container-convos']}>
                    <CiChat1 />
                   <p>{convo.title}</p>
            
            </div>
            ))}

            

            

        </div>

        <div className={styles['sidebar-container-bottomMost-userDisplay']}>
            <FaUser />
            <div className={styles['sidebar-container-bottomMost-userDisplay-nameAndplan']}>
                <p>Aditya Shaw</p>
                <span>free</span>
            </div>
            <RiCoinsFill />
            <IoLogOutOutline />

        </div>

    </div>
    </>
}

export default Sidebar;