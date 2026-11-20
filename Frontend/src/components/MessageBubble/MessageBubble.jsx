import React from "react";
import styles from './MessageBubble.module.css'

const MessageBubble = ({role,msg})=>{
    // console.log(msg)
    return<>

    {role=="user"?(<div className={styles['MessageBubble-role-user']}>{msg}</div>):(<div className={styles['MessageBubble-role-assistant']}>{msg}</div>)}
    
    
    </>
}

export default MessageBubble