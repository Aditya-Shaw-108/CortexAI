import React, { useEffect } from "react";
import styles from './ChatArea.module.css'
import Navbar from "../Navbar/Navbar";
import ChatInput from "../ChatInput/ChatInput";
import MessageList from "../MessageList/MessageList";
import { useSelector } from "react-redux";


const ChatArea = ()=>{

    const convoID = useSelector(state=> state.conversation.convoID)

    return(
        <div className={styles['chatArea-container']}>
            <Navbar />
            <MessageList />
            <ChatInput />
        </div>
    )
}

export default ChatArea

