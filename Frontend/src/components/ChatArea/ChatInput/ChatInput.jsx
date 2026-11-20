import React, { useState } from "react";
import styles from './ChatInput.module.css'
import { GoPaperclip } from "react-icons/go";
import { IoMicSharp } from "react-icons/io5";
import { LuSendHorizontal } from "react-icons/lu";
import { useDispatch, useSelector , useStore } from "react-redux";
import chatAgent from "../../../features/chatAgent";
import { setMessages,addMessage } from "../../../redux/messageSlice";
import createConversation from "../../../features/createConversation";
import { addConversation, setSelectedConversation, setSkipNextFetch } from "../../../redux/conversationSlice";



const ChatInput = ()=>{
    const [text,setText] = useState('')
    
    const selectedConversation = useSelector(state=> state.conversation.selectedConversation)
    const dispatch = useDispatch()

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            handleSendbtn();
        }
    };

    const handleNewChat = async()=>{
        try{
            const data = await createConversation()
            const newconvoId = data.convo._id;
            const title = data.convo.title;

            dispatch(setSkipNextFetch(true));

            dispatch(addConversation(data.convo))
            dispatch(setSelectedConversation({convoId:newconvoId,title}))
            return newconvoId
        }catch (err) {
            console.log(err);
            dispatch(setSkipNextFetch(false));
        }
    }

    const handleSendbtn = async()=>{

        let convoId = selectedConversation?.convoId;
        if (!convoId) {
            convoId = await handleNewChat();
        }

        if (!convoId) {
            console.log("no convoID",convoId)
            return
        }

        console.log(convoId,text)

        dispatch(addMessage({role:"user",content:text.trim()}))
        setText('')
        console.log(convoId,'agent call')
        const data = await chatAgent(text.trim(),convoId)
        dispatch(addMessage({role:"assistant",content:data.response}))

        console.log(text)
        console.log(data.response)
    }


    return(
        <div className={styles['chatInput-Container']} onKeyDown={handleKeyDown}>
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