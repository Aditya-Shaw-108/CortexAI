import React, { useEffect } from "react";
import styles from './ChatArea.module.css'
import Navbar from "../Navbar/Navbar";
import ChatInput from "../ChatInput/ChatInput";
import MessageList from "../MessageList/MessageList";
import { useSelector } from "react-redux";
import getMsg from "../../../features/getMessages";
import { useDispatch } from "react-redux";
import { setMessages } from "../../../redux/messageSlice";
import { setSkipNextFetch } from "../../../redux/conversationSlice";

const ChatArea = ()=>{

    const dispatch = useDispatch();

    const selectedConversation = useSelector(state=> state.conversation.selectedConversation)
    const skipNextFetch = useSelector(state => state.conversation.skipNextFetch);

    useEffect(()=>{
        if (skipNextFetch) {
            dispatch(setSkipNextFetch(false));
            return;
        }
        const msglist = async ()=>{
            const id = selectedConversation?.convoId
            const data = await getMsg(id)
            dispatch(setMessages(data.data))
        }
        if(selectedConversation) msglist()

    },[selectedConversation])

    
    return(
        <div className={styles['chatArea-container']}>
            <Navbar />
            <MessageList />
            <ChatInput />
        </div>
    )
}

export default ChatArea

