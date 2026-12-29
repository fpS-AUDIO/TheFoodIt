import styles from "./Button.module.css";
import { Link } from "react-router-dom";

// With "to" the button is a real link (search engines and keyboards can follow it)
function Button({ children, onClick, type, htmlType, to, label }) {
  const className = `noSelect ${styles.button} ${styles[type] || ""}`;

  if (to)
    return (
      <Link to={to} onClick={onClick} className={className}>
        {children}
      </Link>
    );

  return (
    <button type={htmlType} aria-label={label} onClick={onClick} className={className}>
      {children}
    </button>
  );
}

export default Button;
