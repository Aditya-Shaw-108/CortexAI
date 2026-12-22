import React from "react";
import styles from './MessageBubble.module.css'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const MessageBubble = ({role,msg,images})=>{
    return<>

    {role=="user"?
    (<div className={styles['MessageBubble-role-user']}><Markdown>{msg}</Markdown></div>)
    :(<div className={styles['MessageBubble-role-assistant']}>
        {/* <Markdown>{msg}</Markdown> */}
        


<Markdown
  remarkPlugins={[remarkGfm]}
  components={{
    h1: ({ children }) => (
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "24px 0 14px", color: "#f4f4f5" }}>
        {children}
      </h1>
    ),

    h2: ({ children }) => (
      <h2 style={{ fontSize: 24, fontWeight: 700, margin: "22px 0 12px", color: "#f4f4f5" }}>
        {children}
      </h2>
    ),

    h3: ({ children }) => (
      <h3 style={{ fontSize: 20, fontWeight: 650, margin: "20px 0 10px", color: "#f4f4f5" }}>
        {children}
      </h3>
    ),

    p: ({ children }) => (
      <p style={{ fontSize: 15, lineHeight: 1.75, margin: "10px 0", color: "#f4f4f5" }}>
        {children}
      </p>
    ),

    strong: ({ children }) => (
      <strong style={{ fontWeight: 700, color: "#ffffff" }}>{children}</strong>
    ),

    em: ({ children }) => (
      <em style={{ fontStyle: "italic", color: "#d4d4d8" }}>{children}</em>
    ),

    ul: ({ children }) => (
      <ul style={{ paddingLeft: 25, margin: "12px 0", listStyleType: "disc", color: "#f4f4f5" }}>
        {children}
      </ul>
    ),

    ol: ({ children }) => (
      <ol style={{ paddingLeft: 25, margin: "12px 0", listStyleType: "decimal", color: "#f4f4f5" }}>
        {children}
      </ol>
    ),

    li: ({ children }) => (
      <li style={{ margin: "6px 0", paddingLeft: 4, lineHeight: 1.7, color: "#f4f4f5" }}>
        {children}
      </li>
    ),

    blockquote: ({ children }) => (
      <blockquote style={{
        borderLeft: "3px solid #a1a1aa",
        background: "#141419",
        margin: "16px 0",
        padding: "10px 16px",
        borderRadius: "0 8px 8px 0",
        color: "#a1a1aa",
      }}>
        {children}
      </blockquote>
    ),

    a: ({ href, children }) => (
      <a href={href} target="_blank" rel="noopener noreferrer"
        style={{
          color: "#6a6ad0",
          textDecoration: "underline",
          textUnderlineOffset: 3,
        }}>
        {children}
      </a>
    ),

    hr: () => (
      <hr style={{
        border: 0,
        borderTop: "1px solid rgba(255,255,255,0.1)",
        margin: "24px 0",
      }} />
    ),

    table: ({ children }) => (
      <div style={{
        width: "100%",
        overflowX: "auto",
        margin: "16px 0",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 10,
        background: "#141419",
      }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left",
          fontSize: 14,
          minWidth: 500,
          color: "#f4f4f5",
        }}>
          {children}
        </table>
      </div>
    ),

    thead: ({ children }) => (
      <thead style={{ background: "#1e1e24" }}>
        {children}
      </thead>
    ),

    tbody: ({ children }) => (
      <tbody>{children}</tbody>
    ),

    tr: ({ children }) => (
      <tr style={{
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}>
        {children}
      </tr>
    ),

    th: ({ children }) => (
      <th style={{
        padding: "12px 16px",
        fontWeight: 700,
        textAlign: "left",
        whiteSpace: "nowrap",
        color: "#ffffff",
        borderBottom: "1px solid rgba(255,255,255,0.12)",
      }}>
        {children}
      </th>
    ),

    td: ({ children }) => (
      <td style={{
        padding: "12px 16px",
        verticalAlign: "top",
        lineHeight: 1.6,
        color: "#d4d4d8",
      }}>
        {children}
      </td>
    ),

    pre: ({ children }) => (
      <pre style={{
        overflowX: "auto",
        padding: 16,
        margin: "14px 0",
        borderRadius: 10,
        background: "#141419",
        border: "1px solid rgba(255,255,255,0.1)",
        fontSize: 13,
        lineHeight: 1.6,
        tabSize: 2,
        color: "#f4f4f5",
      }}>
        {children}
      </pre>
    ),

    code: ({ children, className, ...props }) => {
      const isBlock = className?.startsWith("language-");

      return (
        <code
          className={className}
          {...props}
          style={{
            fontFamily: "'Fira Code', Consolas, monospace",
            fontSize: isBlock ? 13 : "0.9em",
            background: isBlock ? "transparent" : "#1e1e24",
            border: isBlock ? "none" : "1px solid rgba(255,255,255,0.1)",
            padding: isBlock ? 0 : "2px 6px",
            borderRadius: 5,
            whiteSpace: isBlock ? "pre" : "normal",
            color: isBlock ? "inherit" : "#d4d4d8",
          }}
        >
          {children}
        </code>
      );
    },
  }}
>
  {msg}
</Markdown>



        <div className={styles['MessageBubble-role-assistant-images-container']}>
            {images.map((image,idx)=>(
            <img key={idx} src={image} alt="image" loading="lazy" onError={e => (e.target.style.display = 'none')} />
        ))}
        </div>
        </div>)}
    
    
    </>
}

export default MessageBubble