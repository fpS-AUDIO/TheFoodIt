import styles from "./MainContent.module.css";
import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Spinner from "../Spinner/Spinner";

function MainContent() {
  return (
    <main id="content" tabIndex={-1} className={styles.main}>
      {/* header and footer stay in place while a page is loading */}
      <Suspense
        fallback={
          <div className={styles.loading}>
            <Spinner />
          </div>
        }
      >
        <Outlet />
      </Suspense>
    </main>
  );
}

export default MainContent;
