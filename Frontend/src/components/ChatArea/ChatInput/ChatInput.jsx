import React, { useState } from "react";
import styles from './ChatInput.module.css'
import { GoPaperclip } from "react-icons/go";
import { IoMicSharp } from "react-icons/io5";
import { LuSendHorizontal } from "react-icons/lu";
import { useDispatch, useSelector } from "react-redux";
import chatAgent from "../../../features/chatAgent";
import { setMessages } from "../../../redux/messageSlice";


const ChatInput = ()=>{
    const [text,setText] = useState('')
    const convoId = useSelector(state=>state?.conversation?.selectedConversation)
    const dispatch = useDispatch()

    const handleSendbtn = async()=>{
        console.log(convoId.convoId)

        const data = await chatAgent(text,convoId?.convoId)
        console.log(data.response)
        dispatch(setMessages.push_back(data.response))

        console.log(text)
        setText('')
    }
    return(
        <div className={styles['chatInput-Container']}>
            <textarea id="chatInput-Container-textarea" placeholder="Ask Anything..." value={text} onChange={(e) => setText(e.target.value)}></textarea>
            <div className={styles['chatInput-Container-icons']}>

                <div className={styles['chatInput-Container-icons-left-sideicon']}>
                    <GoPaperclip className={styles['chatInput-Container-icons-paperclip']}/>
                    <IoMicSharp className={styles['chatInput-Container-icons-mic']}/>
                </div>

                <div className={styles['chatInput-Container-icons-right-sideicon']}>
                    <button disabled={!text.trim()}  onClick={ handleSendbtn}> <LuSendHorizontal /> </button>
                </div>

            </div>
            
        </div>
    )
}

export default ChatInput