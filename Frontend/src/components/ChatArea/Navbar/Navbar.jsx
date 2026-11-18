import React from "react";
import styles from './Navbar.module.css'
import { CiChat1 } from "react-icons/ci";
import { useSelector } from "react-redux";

const Navbar = ()=>{
    const selectedConversation = useSelector(state=> state.conversation.selectedConversation)
    const allMessage = useSelector(state=>state.message.messages) 

    // console.log(selectedConversation?.title)
    if(selectedConversation){
        return(
        <div className={styles['navbar-container']}>
            <div className={styles['navbar-container-chat-title-display']}>
                <CiChat1 />
                {/* :<p>Chat Title </p> */}
                {selectedConversation?.title? <p>{selectedConversation?.title}</p>:<p>New Chat </p>}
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