import styles from "./KcalCalculator.module.css";
import { Outlet } from "react-router-dom";

// general components
import Accordion from "../../components/Accordion/Accordion";
import Disclairmer from "../../components/Disclairmer/Disclairmer";
import FeatureIntro from "../../components/FeatureIntro/FeatureIntro";

// feature components
import KcalNavigation from "../../features/KcalCalculator/KcalNavigation/KcalNavigation";

// texts
import t from "../../i18n/kcal";

function KcalCalculator() {
  return (
    <>
      <div className={styles.wrapper}>
        <FeatureIntro title={t.title}>{t.intro}</FeatureIntro>

        <KcalNavigation />
        <div className={styles.content}>
          {/* Outlet will be replaced with nested Route component */}
          <Outlet />
          <Accordion topics={t.faq} />
        </div>

        <Disclairmer message={t.disclaimer} />
      </div>
    </>
  );
}

export default KcalCalculator;
