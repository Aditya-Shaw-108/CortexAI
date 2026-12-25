import React from 'react'
import styles from './Sidebar.module.css'
import { BsLayoutSidebar } from "react-icons/bs";
import { BsLayoutSidebarReverse } from "react-icons/bs";
import { FaPlus } from "react-icons/fa6";
import { CiChat1 } from "react-icons/ci";
import { FaUser } from "react-icons/fa";
import { RiCoinsFill } from "react-icons/ri";
import { IoLogOutOutline } from "react-icons/io5";
import { useEffect,useState } from 'react';
import getConversations from '../../features/getConversations';
import {setConversations, setConvoID, setConvoTitle} from '../../redux/conversationSlice';
import createConversation from '../../features/createConversation';
import { useDispatch ,useSelector } from 'react-redux';
import logout from '../../features/logout';
import { setUserdata } from '../../redux/userSlice';
import { setArtifacts, setMessages } from '../../redux/messageSlice';
import { MdDeleteOutline } from "react-icons/md";
import deleteConversation from '../../features/deleteConversation';
import getMsg from '../../features/getMessages';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { setSidebarCollapse } from '../../redux/conversationSlice';

const Sidebar = ()=>{

    const navigate = useNavigate();

    // const [sidebarCollapse,setSidebarCollapse] = useState(false)
    const [activeConvo, setActiveConvo] = useState(null);
    
    
    const dispatch = useDispatch();

    const conversations = useSelector((state) => state.conversation.conversations);
    const convoTitle = useSelector((state)=> state.conversation.convoTitle);
    const currentConvoID = useSelector((state) => state.conversation.convoID);
    const sidebarCollapse = useSelector(state => state.conversation.sidebarCollapse)

    const userData = useSelector((state) => state.user.userData);

    const avatar = userData?.user?.avatar || "";

    useEffect(()=>{
         const fetchConvo= async()=>{
            try{
                const data = await getConversations();
                dispatch(setConversations(data.convo));
            }catch (err) {
                console.log(err);
           }
         }
         fetchConvo()
    },[convoTitle])


    useEffect(()=>{
            if(!activeConvo) return

    const msglist = async () => {
    const id = activeConvo;
    const data = await getMsg(id);
    const messages = (data?.data) ? data.data : [];

    // Find the last message that actually has artifacts
    const lastArtifactMsg = [...messages]
        .reverse()
        .find((msg) => Array.isArray(msg?.artifacts) && msg.artifacts.length > 0);

    const lastArtifact = lastArtifactMsg?.artifacts?.at(-1) ?? null;

    
    dispatch(setMessages(messages));
    dispatch(setArtifacts([lastArtifact]));
};
            if(activeConvo) msglist()
    
        },[activeConvo])

    const handleNewChat = async()=>{
        try{
            dispatch(setMessages([]))
            dispatch(setConvoID(null))
            dispatch(setConvoTitle(null))
            dispatch(setArtifacts([]))
            navigate('/')
        }catch (err) {
            console.log(err);
        }
    }

    

    const handleDelete = async (convoId) => {
        try {
            const isDeletingActive = (activeConvo === convoId || currentConvoID === convoId);

            await deleteConversation(convoId);

            dispatch(setConversations(conversations.filter(convo => convo._id !== convoId)));


            if (isDeletingActive) {
                setActiveConvo(null);
                dispatch(setMessages([]));
                dispatch(setConvoID(null));
                dispatch(setConvoTitle(null));
                dispatch(setArtifacts([]));
                navigate('/');
            }
        } catch (err) {
            console.error('Failed to delete conversation:', err);
        }
    };

    const handleLogout = async()=>{
        try{
            const data = await logout()
            dispatch(setUserdata(null))
            console.log(data)
            dispatch(setMessages([]));
            dispatch(setConvoID(null));
            dispatch(setConvoTitle(null));
            dispatch(setArtifacts([]))
        }catch (err) {
            console.log(err);
        }
    }

    const handleSidebarCollapse = ()=>{
        sidebarCollapse? dispatch(setSidebarCollapse(false)) : dispatch(setSidebarCollapse(true))
    }

    const handleConvo = (convoId,title)=>{
        setActiveConvo(convoId)
        dispatch(setConvoTitle(title))
        dispatch(setConvoID(convoId))
        navigate(`/${convoId}`)
    }

    const handlePayment = async()=>{
            try{
                console.log("clicked")
                toast.info("Coming Soon")
            }catch(err){
                console.log("SomeThing went wrong while uploading file ",err)
            }
        }

    if(sidebarCollapse==true){

        return (
            <div className={`${styles['sidebar-container']} ${styles['sidebar-container-collapsed']}`} style={{width:"80px"}}>

        <div className={styles['sidebar-container-topmost-appNameDisplay']} style={{display: "flex",alignItems: "center",justifyContent: "center"}}>
            <BsLayoutSidebarReverse onClick={handleSidebarCollapse}/>
            
        </div>

        <div className={styles['sidebar-container-newChat-btn']} onClick={handleNewChat}>
            <FaPlus />
        </div>

        <div className={styles['sidebar-container-convo-container']}>
  

            {conversations.map((convo,idx)=>(
                <div key={idx} onClick={()=>handleConvo(convo._id,convo.title)} 
                   className={`${styles['sidebar-container-convo-container-convos']} ${activeConvo === convo._id ? styles.active : ""}`}  style={{display: "flex",alignItems: "center",justifyContent: "center"}}>
                    <CiChat1 />
            </div>
            ))}
        </div>

        <div className={styles['sidebar-container-bottomMost-userDisplay']} style={{display: "flex",alignItems: "center",justifyContent: "center"}}>
            {avatar ?( <img src={avatar}  referrerPolicy="no-referrer" alt="user" /> ):(<FaUser />)}

        </div>

    </div>
        )


    } 


    return<>

    <div className={styles['sidebar-container']}>

        <div className={styles['sidebar-container-topmost-appNameDisplay']}>
            <BsLayoutSidebar onClick={handleSidebarCollapse}/>
            <h2>CortexAI</h2>
            <span>free</span>
        </div>

        <div className={styles['sidebar-container-newChat-btn']} onClick={handleNewChat}>
            <FaPlus />
            <p>New Chat</p>
        </div>

        <div className={styles['sidebar-container-convo-container']}>
  
            {conversations.length=== 0 ? ( <span>No recent conversations</span> ) : (<span>Recent</span>)}

            {conversations.map((convo,idx)=>(
            <div key={idx} onClick={()=>handleConvo(convo._id,convo.title)} 
            className={`${styles['sidebar-container-convo-container-convos']} ${activeConvo === convo._id ? styles.active : ""}`}>
                <CiChat1 />
                <p>{convo?.title}</p>
                     <MdDeleteOutline
                        onClick={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            handleDelete(convo._id);
                        }}
                    />  
                </div>
                
            ))}
        </div>

        <div className={styles['sidebar-container-bottomMost-userDisplay']}>
            {avatar ?( <img src={avatar}  referrerPolicy="no-referrer" alt="user" /> ):(<FaUser />)}

 
            <div className={styles['sidebar-container-bottomMost-userDisplay-nameAndplan']}>
                <p>{userData?.user?.name || 'User'}</p>
                <span>free</span>
            </div>
            <RiCoinsFill onClick={handlePayment}/>
            <IoLogOutOutline onClick={handleLogout}/>

        </div>

    </div>
    </>
}

export default Sidebar;