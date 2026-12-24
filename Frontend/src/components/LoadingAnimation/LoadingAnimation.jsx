import { useEffect, useState } from "react";
import styles from "./LoadingAnimation.module.css";

const stages = ["Thinking", "Analyzing", "Generating"];

export function LoadingAnimation() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setI((prev) => (prev + 1) % stages.length);
    }, 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={styles.row}>
      <div className={styles.bubble}>
        <span className={styles.pulseDot} />
        <span className={styles.label}>{stages[i]}</span>
      </div>
    </div>
  );
}