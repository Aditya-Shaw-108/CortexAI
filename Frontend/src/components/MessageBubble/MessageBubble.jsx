import React from "react";
import styles from './MessageBubble.module.css'
import Markdown from 'react-markdown'

const MessageBubble = ({role,msg})=>{
    // console.log(msg)
    return<>

    {role=="user"?
    (<div className={styles['MessageBubble-role-user']}><Markdown>{msg}</Markdown></div>)
    :(<div className={styles['MessageBubble-role-assistant']}><Markdown>{msg}</Markdown></div>)}
    
    
    </>
}

export default MessageBubble