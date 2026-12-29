import styles from "./AppLayout.module.css";
import { useEffect } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import toast from "react-hot-toast";

// Redux and Store
import { useDispatch, useSelector } from "react-redux";
import { clearErrorMessage } from "../../store/slices/appLayoutSlice";

// Custom components
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import PrivacyNotice from "../PrivacyNotice/PrivacyNotice";
import Seo from "../../seo/Seo";
import t from "../../i18n";

function AppLayout() {
  const { errorMessage, secondsAutoRemoveError } = useSelector(
    (store) => store.appLayout
  );
  const dispatch = useDispatch();

  // automatically remove error message and show toast
  useEffect(() => {
    if (!errorMessage) return;
    toast.error(errorMessage);

    const timer = setTimeout(() => {
      dispatch(clearErrorMessage());
    }, 1000 * secondsAutoRemoveError);

    // Cleanup the timer if the component is unmounted before the timer ends
    return () => clearTimeout(timer);
  }, [errorMessage, secondsAutoRemoveError, dispatch]);

  return (
    <div className={styles.wrapper}>
      <Seo />
      <a className={styles.skip} href="#content">
        {t.nav.skip}
      </a>
      <Header />
      <Outlet />
      <Footer />
      <PrivacyNotice />
      <ScrollRestoration />
    </div>
  );
}

export default AppLayout;
