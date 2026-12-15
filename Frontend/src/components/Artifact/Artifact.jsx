import React, { useState, useEffect, useMemo } from "react";
import styles from './Artifact.module.css';
import { Code2, PanelRightClose, PanelRightOpen, Copy, Check, Eye } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useSelector } from "react-redux";
import Editor from '@monaco-editor/react';

const Artifact = () => {
    const artifact = useSelector((state) => state.message?.artifacts[0]);
    const title = artifact?.title?.slice(0, 40) || "Artifact";
    const files = useMemo(() => (Array.isArray(artifact?.files) ? artifact.files : []), [artifact?.files]);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [viewMode, setViewMode] = useState("code");
    const [activeFile, setActiveFile] = useState("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (files.length > 0 && !files.some((f) => f.name === activeFile)) {
            setActiveFile(files[0].name);
        }
    }, [files, activeFile]);

    const currentFileObj = useMemo(
        () => files.find((f) => f.name === activeFile),
        [files, activeFile]
    );

    const getLanguage = (fileName = "") => {
    const name = fileName.toLowerCase();
    if (name.endsWith(".html") || name.endsWith(".htm")) return "html";
    if (name.endsWith(".css")) return "css";
    if (name.endsWith(".scss")) return "scss";
    if (name.endsWith(".less")) return "less";
    if (name.endsWith(".js") || name.endsWith(".jsx") || name.endsWith(".mjs")) return "javascript";
    if (name.endsWith(".ts") || name.endsWith(".tsx")) return "typescript";
    if (name.endsWith(".json")) return "json";
    if (name.endsWith(".md") || name.endsWith(".markdown")) return "markdown";
    if (name.endsWith(".py")) return "python";
    if (name.endsWith(".java")) return "java";
    if (name.endsWith(".c") || name.endsWith(".h")) return "c";
    if (name.endsWith(".cpp") || name.endsWith(".cc") || name.endsWith(".hpp")) return "cpp";
    if (name.endsWith(".cs")) return "csharp";
    if (name.endsWith(".go")) return "go";
    if (name.endsWith(".rs")) return "rust";
    if (name.endsWith(".php")) return "php";
    if (name.endsWith(".sql")) return "sql";
    if (name.endsWith(".sh") || name.endsWith(".bash")) return "shell";
    if (name.endsWith(".yaml") || name.endsWith(".yml")) return "yaml";
    if (name.endsWith(".xml") || name.endsWith(".svg")) return "xml";
    return "plaintext";
};

    const previewDoc = useMemo(() => {
        const htmlFile = files.find((f) => f.name.endsWith(".html"))?.content || "";
        const cssFile = files.find((f) => f.name.endsWith(".css"))?.content || "";
        const jsFile = files.find((f) => f.name.endsWith(".js"))?.content || "";

        return `
            <!DOCTYPE html>
            <html>
              <head>
              <style>html,body{margin:0;min-height:100vh;background:#0b0b0f;}</style>
                <style>${cssFile}</style>
              </head>
              <body>
                ${htmlFile}
                <script>${jsFile}</script>
              </body>
            </html>
        `;
    }, [files]);



    if (!artifact || files.length === 0) {
        return null;
    }

    const toggleCollapse = () => {
        setIsCollapsed((prev) => !prev);
    };

    const handleCopy = async () => {
        const contentToCopy = currentFileObj?.content ?? "";
        try {
            await navigator.clipboard.writeText(contentToCopy);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <AnimatePresence initial={false} mode="wait">
            {!isCollapsed ? (
                <motion.aside
                    key="artifact-expanded"
                    className={styles['artifact-container']}
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 400, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                    {/* Layer 1: Top Header Bar */}
                    <div className={styles['artifact-container-layer1-container']}>
                        <div className={styles['artifact-container-layer1-left']}>
                            <button
                                type="button"
                                className={styles['artifact-container-layer1-btn']}
                                onClick={toggleCollapse}
                                aria-label="Collapse artifact pane"
                            >
                                <PanelRightClose className={styles['artifact-container-layer1-close']} />
                            </button>

                            <div className={styles['artifact-container-layer1-title']}>
                                <Code2 className={styles['artifact-container-layer1-icon']} />
                                <span>{title}</span>
                            </div>

                            <button
                                type="button"
                                className={styles['artifact-container-layer1-btn']}
                                onClick={handleCopy}
                                aria-label="Copy file content"
                                title="Copy"
                            >
                                {copied ? <Check size={15} /> : <Copy size={15} />}
                            </button>
                        </div>

                        <div className={styles['artifact-container-layer1-modes']}>
                            <button
                                type="button"
                                className={`${styles['artifact-mode-btn']} ${viewMode === "code" ? styles['artifact-mode-active'] : ""}`}
                                onClick={() => setViewMode("code")}
                            >
                                <Code2 size={14} />
                                <span>Code</span>
                            </button>

                            <button
                                type="button"
                                className={`${styles['artifact-mode-btn']} ${viewMode === "preview" ? styles['artifact-mode-active'] : ""}`}
                                onClick={() => setViewMode("preview")}
                            >
                                <Eye size={14} />
                                <span>Preview</span>
                            </button>
                        </div>
                    </div>

                    {/* Layer 2: File Tabs (Code Mode) */}
                    {viewMode === "code" && (
                        <div className={styles['artifact-tabs-bar']}>
                            {files.map((file, idx) => {
                                const isActive = activeFile === file.name;
                                return (
                                    <button
                                        key={file.name || idx}
                                        type="button"
                                        className={`${styles['artifact-tab-btn']} ${isActive ? styles['artifact-tab-active'] : ""}`}
                                        onClick={() => setActiveFile(file.name)}
                                    >
                                        {file.name}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* Layer 3: Code View / Preview Body */}
                    <div className={styles['artifact-body']}>
                        {viewMode === "code" ? (
                                <Editor
                                    height="100%"
                                    theme="vs-dark"
                                    language={getLanguage(activeFile)}
                                    value={currentFileObj?.content ?? ""}
                                    options={{ readOnly: true,fontSize: 12,lineHeight: 18, minimap: { enabled: false } }}
                                />                      
                        ) : (
                            <iframe
                                 
                                title="Artifact Preview"
                                className={styles['artifact-preview-frame']}
                                srcDoc={previewDoc}
                                sandbox="allow-scripts"
                            />
                        )}
                    </div>
                </motion.aside>
            ) : (
                <motion.div
                    key="artifact-collapsed"
                    className={styles['artifact-collapsed-strip']}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    onClick={toggleCollapse}
                >
                    <button
                        type="button"
                        className={styles['artifact-container-layer1-btn']}
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleCollapse();
                        }}
                        aria-label="Expand artifact pane"
                    >
                        <PanelRightOpen className={styles['artifact-container-layer1-close']} />
                    </button>
                    <span className={styles['artifact-collapsed-label']}>{title}</span>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Artifact;