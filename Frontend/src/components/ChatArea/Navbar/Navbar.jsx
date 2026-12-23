import React from "react";
import styles from './Navbar.module.css'
import { CiChat1 } from "react-icons/ci";
import { useSelector } from "react-redux";
// import { BsLayoutSidebarReverse } from "react-icons/bs";

const Navbar = ()=>{
    const convoID = useSelector(state=> state.conversation.convoID)
    const convoTitle = useSelector(state => state.conversation.convoTitle)
    const allMessage = useSelector(state=>state.message.messages) 

    

       if(convoID){
        return(
        <div className={styles['navbar-container']}>

            {/* <div className={styles['navbar-container-sidebar-collapsebtn']}><BsLayoutSidebarReverse /></div> */}


            <div className={styles['navbar-container-chat-title-display']}>
                <CiChat1 />
                {convoTitle? <p>{convoTitle}</p>:<p>New Chat</p>}
                
            </div>

            <div className={styles['navbar-container-msg-count-display']}>
                <p>Messages</p>
                {allMessage?<span>{allMessage.length}</span>:<span>0</span>}
            </div>

        </div>
    )
    }
}

export default Navbar