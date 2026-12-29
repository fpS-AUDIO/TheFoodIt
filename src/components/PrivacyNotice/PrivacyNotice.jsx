import styles from "./PrivacyNotice.module.css";

import { useNavigate, useLocation, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userAcceptedPrivacy } from "../../store/slices/appLayoutSlice";

import Button from "../Button/Button";

function PrivacyNotice() {
  // redux
  const dispatch = useDispatch();
  const appLayout = useSelector((store) => store.appLayout);

  const navigate = useNavigate();
  const location = useLocation();

  function handleAccept() {
    dispatch(userAcceptedPrivacy());
    // redirect to the original intended location after accepting
    const redirectPath = location.state?.from?.pathname || "/";
    navigate(redirectPath);
  }
  // check if used accepted privacy or reading privacy policy
  if (
    appLayout.isUserAcceptedPrivacy ||
    location.pathname === "/PrivacyPolicy"
  )
    return null;

  return (
    <div className={styles.privacyNoticeWrapper}>
      <div className={styles.privacyNotice}>
        <div className={styles.privacyContent}>
          <p>
            TheFoodIt saves your settings and calculations only in this browser,
            so that its tools can work. No advertising or tracking cookies are
            used. For details, please read our{" "}
            <Link className={styles.privacyLink} to="/PrivacyPolicy">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <Button type={"cta"} onClick={handleAccept}>
          OK, got it
        </Button>
      </div>
    </div>
  );
}

export default PrivacyNotice;
