import React from "react";
import styles from './ChatArea.module.css'
import Navbar from "../Navbar/Navbar";
import ChatInput from "../ChatInput/ChatInput";
import MessageList from "../MessageList/MessageList";

const ChatArea = ()=>{
    
    
    return(
        <div className={styles['chatArea-container']}>
            <Navbar />
            <MessageList />
            <ChatInput />
        </div>
    )
}

export default ChatArea

