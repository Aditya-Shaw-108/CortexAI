import React, { useRef, useState, useEffect} from "react";
import styles from './ChatInput.module.css'
import { GoPaperclip } from "react-icons/go";
import { IoMicSharp } from "react-icons/io5";
import { LuSendHorizontal } from "react-icons/lu";
import { useDispatch, useSelector} from "react-redux";
import chatAgent from "../../../features/chatAgent";
import { addMessage, setArtifacts } from "../../../redux/messageSlice";
import createConversation from "../../../features/createConversation";
import { addConversation, setConvoID, setConvoTitle} from "../../../redux/conversationSlice";
import updateConversation from "../../../features/updateConversation";
import { FileText, Presentation, Zap, MessageSquare, Code2, ImageIcon, Globe } from "lucide-react";
import { startRecording,stopRecording } from "../../../../utils/speechToText";
import speechToText from "../../../features/speechToTText";
import { FaRegStopCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { setIsLoading } from "../../../redux/messageSlice";
 import { ToastContainer, toast } from 'react-toastify';

const ChatInput = ()=>{
    const navigate = useNavigate();
    const [text,setText] = useState('') 
    const [recording,setRecording] = useState(false)
    
    const convoId = useSelector(state=> state.conversation.convoID)
    const convoTitle = useSelector(state => state.conversation.convoTitle)
    const convoIdRef = useRef(convoId);
    const [selectedAgent,setSelectedAgent] = useState('auto')

    const agents = [
    { id: "auto", icon: Zap, label: "Auto" },
    { id: "chat", icon: MessageSquare, label: "Chat" },
    { id: "coding", icon: Code2, label: "Coding" },
    { id: "pdf", icon: FileText, label: "Pdf" },
    { id: "ppt", icon: Presentation, label: "Ppt" },
    { id: "vision", icon: ImageIcon, label: "Image" },
    { id: "search", icon: Globe, label: "Search" },
];

    useEffect(() => {
        convoIdRef.current = convoId;
    },[convoId]);

    const dispatch = useDispatch()

    const handleKeyDown = async (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            if(text.trim()){
                await handleSendbtn(text);
                setText('')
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
            navigate(`/${newconvoId}`)
            return newconvoId
        }catch (err) {
            console.log(err);
        }
    }

    const handleSendbtn = async (text) => {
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
        dispatch(setIsLoading(true))

        const data = await chatAgent(text.trim(), currentConvoId,selectedAgent );
        if(convoIdRef.current === currentConvoId){
            dispatch(addMessage({
                role: "assistant",
                content: data.response,
                images: data.images
            }));
            console.log(data.artifacts)
            if(data.artifacts?.length > 0) dispatch(setArtifacts(data.artifacts))
                dispatch(setIsLoading(false))
        }
    };

    const handleAgent = async(agent) =>{
        setSelectedAgent(agent)
    }

    const handleMic = async()=>{
        try{
            if(recording === false){
                setRecording(true)
                await startRecording()
            }
            else{
                setRecording(false)
                const data = await stopRecording()
                const response = await speechToText(data);
                setText(response.text)
                await handleSendbtn(response.text)
            }

        }catch(err){
            console.log("Error occured while using mic ",err )
        }
    }

    const handleFileUpload = async()=>{
        try{
            toast.info("Coming Soon")
        }catch(err){
            console.log("SomeThing went wrong while uploading file ",err)
        }
    }



    return(
        <div className={styles['chatInput-Container']} onKeyDown={handleKeyDown}>
            <div className={styles['chatInput-Container-agents-container']} >
                {agents.map((agent,idx)=>{
                    const Icon = agent.icon
                    return(
                    <div key={idx} className={`${styles['chatInput-Container-agents-container-agent']} ${selectedAgent === agent.id ? styles.active : ''}`} onClick={()=>handleAgent(agent.id)}>
                         <Icon />
                        <span>{agent.label}</span>
                    </div>
                )})}
            </div>
            <textarea id="chatInput-Container-textarea" placeholder="Ask Anything..." value={text} onChange={(e) => setText(e.target.value)}></textarea>
            <div className={styles['chatInput-Container-icons']}>

                <div className={styles['chatInput-Container-icons-left-sideicon']}>
                    <GoPaperclip className={styles['chatInput-Container-icons-paperclip']} onClick={handleFileUpload}/>
                    {recording?(<FaRegStopCircle className={styles['chatInput-Container-icons-mic']} onClick={handleMic}/>):(<IoMicSharp  className={styles['chatInput-Container-icons-mic']} onClick={handleMic}/>)}
                </div>

                <div className={styles['chatInput-Container-icons-right-sideicon']}>
                    <button disabled={!text.trim()}  onClick={()=> handleSendbtn(text)}> <LuSendHorizontal /> </button>
                </div>

            </div>
            
        </div>
    )
}

export default ChatInput