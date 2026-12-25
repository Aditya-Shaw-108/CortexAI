import React, { useState } from "react";
import styles from './Navbar.module.css'
import { CiChat1 } from "react-icons/ci";
import { useSelector,useDispatch } from "react-redux";
import { BsLayoutSidebarReverse } from "react-icons/bs";
import { IoMenu } from "react-icons/io5";
import Sidebar from "../../Sidebar/Sidebar";
import { setSidebarCollapse } from "../../../redux/conversationSlice";

    const Navbar = ()=>{

        const dispatch = useDispatch()

        const [mobileView,setMobileView] = useState(false)

        

        const convoID = useSelector(state=> state.conversation.convoID)
        const convoTitle = useSelector(state => state.conversation.convoTitle)
        const allMessage = useSelector(state=>state.message.messages)
        const sidebarCollapse = useSelector(state => state.conversation.sidebarCollapse) 



       if(convoID){
        return<>
            {(sidebarCollapse&&mobileView) && (
                <div className={styles['mobile-sidebar']}>
                    <Sidebar  onClick={() => dispatch(setSidebarCollapse(false))}/>
                </div>
            )} 

        <div className={styles['navbar-container']}>

            
            <div className={styles['navbar-container-menu']}>
                <IoMenu  onClick={() => dispatch(setSidebarCollapse(false))} />
            </div>
             
            <div className={styles['navbar-container-chat-title-display']}>
                <CiChat1 />
                {convoTitle? <p>{convoTitle}</p>:<p>New Chat</p>}
            </div>

            

            <div className={styles['navbar-container-msg-count-display']}>
                <p>Messages</p>
                {allMessage?<span>{allMessage.length}</span>:<span>0</span>}
            </div>

        </div>
        </>
    }
    else{
        return<>
            <div className={styles['navbar-container-mobile']}>
                <div className={styles['navbar-container-menu']}>
                    <IoMenu  onClick={() => dispatch(setSidebarCollapse(false))} />
                </div>
            </div>
        </>    
    }
}

export default Navbar