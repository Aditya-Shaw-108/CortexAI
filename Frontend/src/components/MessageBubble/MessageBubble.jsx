import React from "react";
import styles from './MessageBubble.module.css'
import Markdown from 'react-markdown'

const MessageBubble = ({role,msg,images})=>{
    // console.log(msg)
    return<>

    {role=="user"?
    (<div className={styles['MessageBubble-role-user']}><Markdown>{msg}</Markdown></div>)
    :(<div className={styles['MessageBubble-role-assistant']}>
        <Markdown>{msg}</Markdown>
        <div className={styles['MessageBubble-role-assistant-images-container']}>
            {images.map((image,idx)=>(
            <img key={idx} src={image} alt="image" loading="lazy" onError={e => (e.target.style.display = 'none')} />
        ))}
        </div>
        </div>)}
    
    
    </>
}

export default MessageBubble