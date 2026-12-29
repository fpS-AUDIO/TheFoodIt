import { useState } from "react";
import styles from "./Accordion.module.css";

// Questions and answers that open one at a time
function Accordion({ topics }) {
  // useState for local state component management
  const [openItem, setOpenItem] = useState(null);

  // function to close/open items
  function toggleItem(index) {
    setOpenItem(openItem === index ? null : index);
  }

  return (
    <div className={styles.accordion}>
      {topics.map((topic, index) => (
        <div
          key={index}
          className={`${styles.item} ${openItem === index ? styles.open : ""}`}
        >
          <button
            type="button"
            aria-expanded={openItem === index}
            className={`noSelect ${styles.questionText}`}
            onClick={() => toggleItem(index)}
          >
            {topic.question}
          </button>
          <svg
            onClick={() => toggleItem(index)}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            className={`${styles.icon} ${
              openItem === index ? styles.active : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
          <div className={styles.hiddenBox}>
            <p className={styles.answer}>{topic.answer}</p>
            <p className={styles.questionSecondary}>{topic.question2}</p>
            <p className={styles.answerSecondary}>{topic.answer2}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Accordion;
