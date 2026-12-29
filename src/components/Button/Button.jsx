import styles from "./Button.module.css";

function Button({ children, onClick, type, htmlType }) {
  return (
    <button
      type={htmlType}
      onClick={onClick}
      className={`noSelect ${styles.button} ${styles[type]}`}
    >
      {children}
    </button>
  );
}

export default Button;
