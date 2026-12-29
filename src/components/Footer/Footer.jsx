import styles from "./Footer.module.css";

import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { closeMenu } from "../../store/slices/navigationSlice";

function Footer({ children }) {
  const dispatch = useDispatch();

  return (
    <>
      <footer className={styles.footer}>
        {children}
        <p className={styles.copyright}>
          &copy; Copyright {new Date().getFullYear()} by{" "}
          <a
            className={styles.link}
            href="https://github.com/fpS-AUDIO"
            target="_blank"
            rel="noopener noreferrer"
          >
            Alexander Ivanov
          </a>
        </p>
        <p className={styles.copyright}>
          <Link
            className={styles.link}
            to="/PrivacyPolicy"
            onClick={() => dispatch(closeMenu())}
          >
            Privacy Policy
          </Link>
        </p>
      </footer>
    </>
  );
}

export default Footer;
