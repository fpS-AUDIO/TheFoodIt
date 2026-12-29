import styles from "./PrivacyNotice.module.css";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userAcceptedPrivacy } from "../../store/slices/appLayoutSlice";
import Button from "../Button/Button";
import t from "../../i18n";

// Only an information: the site uses no cookies that need consent,
// so the notice doesn't block the pages (search engines can read them too)
function PrivacyNotice() {
  const dispatch = useDispatch();
  const isClosed = useSelector((store) => store.appLayout.isUserAcceptedPrivacy);

  if (isClosed) return null;

  return (
    <section className={styles.notice} aria-label={t.notice.label}>
      <p>
        {t.notice.text} <Link to="/privacypolicy">{t.notice.link}</Link>.
      </p>
      <Button type="cta" htmlType="button" onClick={() => dispatch(userAcceptedPrivacy())}>
        {t.notice.close}
      </Button>
    </section>
  );
}

export default PrivacyNotice;
