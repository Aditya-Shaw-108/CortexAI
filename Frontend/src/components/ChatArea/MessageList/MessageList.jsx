// MessageList
import React from "react";
import styles from './MessageList.module.css'
import { useSelector } from "react-redux";
import MessageBubble from "../../MessageBubble/MessageBubble";
import { useRef } from "react";
import { useEffect } from "react";

const MessageList = ()=>{

    const user = useSelector(state=>state.user.userData)
    const allMessage = useSelector(state=>state.message.messages)
    const selectedConversation = useSelector(state=> state.conversation.selectedConversation)
     
    const messageEndRef = useRef(null);

    useEffect(() => {
        messageEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [allMessage]);



    if(allMessage.length===0 ||  !selectedConversation ){
        return(
            <div className={styles['messageList-container-noConvoSelected']}>
            <h1>Cortex AI</h1>
            {user?<strong>How can I help, {user?.user?.name}?</strong>:<strong>How can I help?</strong>}
            <p>Ask me anything -- Core Ideas</p>
            
            <p>or just a quick question</p>

            <div className={styles['messageList-container-noConvoSelected-ideas']}>
                {["Build Netflix","Explain Redis","Build a dashboard"].map((content,idx)=>(
                    <span key={idx}> {content} </span>
                ))}
            </div>
        </div>
        )
    }

    return(
        <div className={styles['messageList-container']}>
           {allMessage?.map((msg,idx)=>(
             <MessageBubble key={idx} msg={msg?.content} role={msg?.role}/>
           ))} 
           <div ref={messageEndRef}></div>
        </div>
    )
}

export default MessageList