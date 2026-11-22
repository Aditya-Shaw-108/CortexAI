import React, { useRef, useState, useEffect} from "react";
import styles from './ChatInput.module.css'
import { GoPaperclip } from "react-icons/go";
import { IoMicSharp } from "react-icons/io5";
import { LuSendHorizontal } from "react-icons/lu";
import { useDispatch, useSelector} from "react-redux";
import chatAgent from "../../../features/chatAgent";
import { addMessage } from "../../../redux/messageSlice";
import createConversation from "../../../features/createConversation";
import { addConversation, setConvoID, setConvoTitle} from "../../../redux/conversationSlice";
import updateConversation from "../../../features/updateConversation";



const ChatInput = ()=>{
    const [text,setText] = useState('')
    
    const convoId = useSelector(state=> state.conversation.convoID)
    const convoTitle = useSelector(state => state.conversation.convoTitle)
    const convoIdRef = useRef(convoId);

    useEffect(() => {
        convoIdRef.current = convoId;
    },[convoId]);


    const dispatch = useDispatch()

    const handleKeyDown = async (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            if(text.trim()){
                await handleSendbtn();
            }
        }
        
    };

    const handleNewChat = async()=>{
        try{
            const data = await createConversation()
            const newconvoId = data.convo._id;
            const title = data.convo.title;
            dispatch(addConversation(data.convo))
            dispatch(setConvoTitle(title))
            dispatch(setConvoID(newconvoId))
            return newconvoId
        }catch (err) {
            console.log(err);
        }
    }



    const handleSendbtn = async () => {
        let currentConvoId = convoId;

        if (!currentConvoId) {
            currentConvoId = await handleNewChat();
        }

        if (!currentConvoId) {
            console.log("no convoID");
            return;
        }

        if (convoTitle === "New Chat" || !convoTitle) {
            const title = text.trim().slice(0, 40);

            await updateConversation(title, currentConvoId);
            dispatch(setConvoTitle(title));
        }

        dispatch(addMessage({
            role: "user",
            content: text.trim()
        }));

        setText('');

        const data = await chatAgent(text.trim(), currentConvoId);

        if(convoIdRef.current === currentConvoId){
            dispatch(addMessage({
                role: "assistant",
                content: data.response
            }));
        }
    };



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