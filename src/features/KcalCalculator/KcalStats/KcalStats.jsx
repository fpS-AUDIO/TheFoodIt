import styles from "./KcalStats.module.css";

import { useDispatch, useSelector } from "react-redux";
import { deleteUserKcalData } from "../../../store/slices/kcalCalculatorSlice";


import { calculateStats } from "./calculateHelpers";

import Button from "../../../components/Button/Button";
import t from "../../../i18n/kcal";
import { formatNumber } from "../../../i18n";

function KcalStats() {
  const kcalCalculator = useSelector((store) => store.kcalCalculator);

  const dispatch = useDispatch();
  const statsResults = kcalCalculator.isUserKcalFormDataLoaded
    ? calculateStats(kcalCalculator.userKcalFormData)
    : null;

  function handleDelete() {
    if (window.confirm(t.results.deleteConfirm)) dispatch(deleteUserKcalData());
  }

  // path to logo file
  const logoPath = `${import.meta.env.VITE_PUBLIC_URL}TheFoodIt-logo.png`;
  // function to generate the pdf
  async function handleGeneratePDF() {
    // the PDF library is heavy: it is downloaded only when needed
    const { generatePDF } = await import("./KcalStatsPdfHelper");
    generatePDF(kcalCalculator.userKcalFormData, statsResults, logoPath);
  }

  if (!kcalCalculator.isUserKcalFormDataLoaded)
    return (
      <div className={styles.statsContainer}>
        <p className={styles.initialMessage}>
          {t.results.empty}
        </p>
      </div>
    );

  return (
    <>
      <div className={styles.statsContainer}>
        <h2 className={styles.subTitle}>{t.results.personal}</h2>

        <div className={styles.subContainer}>
          <div className={styles.statsRow}>
            <p className={styles.label}>{t.form.gender}: </p>
            <p>{t.genders[kcalCalculator.userKcalFormData.gender]}</p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.form.age}: </p>
            <p>{kcalCalculator.userKcalFormData.age} {t.form.years}</p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.form.height}: </p>
            <p>{formatNumber(kcalCalculator.userKcalFormData.height, 0, 3)} cm</p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.form.weight}: </p>
            <p>{formatNumber(kcalCalculator.userKcalFormData.weight, 0, 3)} kg</p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.multiplier}: </p>
            <p>{formatNumber(kcalCalculator.userKcalFormData.pal, 0, 3)}</p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.goal}: </p>
            <p>{t.goals[kcalCalculator.userKcalFormData.goal]}</p>
          </div>
        </div>

        {kcalCalculator.userKcalFormData.goal === "weight" && (
          <div className={styles.notice}>
            <p>
              {statsResults.isUnderweight
                ? t.results.underweightNotice
                : t.results.weightNotice}
            </p>
          </div>
        )}

        <h2 className={styles.subTitle}>{t.results.kcal}</h2>

        <div className={styles.subContainer}>
          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.bmi}: </p>
            <p>
              {formatNumber(statsResults.bmi)}
            </p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.bmr}: </p>
            <p>
              {formatNumber(statsResults.bmr, 0)} kcal
            </p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.tdee}: </p>
            <p>
              {formatNumber(statsResults.tdee, 0)} kcal
            </p>
          </div>

          {kcalCalculator.userKcalFormData.goal === "weight" &&
            !statsResults.isUnderweight && (
              <div className={styles.statsRow}>
                <p className={styles.label}>{t.results.goalKcal}: </p>
                <p>{formatNumber(statsResults.goalKcal, 0)} kcal</p>
              </div>
            )}
        </div>

        <h2 className={styles.subTitle}>{t.results.macros}</h2>
        <div className={styles.subContainer}>
          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.carbs}: </p>
            <p>{statsResults.macros.carbs} g</p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.proteins}: </p>
            <p>{statsResults.macros.proteins} g</p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.fats}: </p>
            <p>{statsResults.macros.fats} g</p>
          </div>
        </div>

        <div className={styles.btnBox}>
          <Button onClick={handleGeneratePDF} type="cta">
            {t.results.pdf}
          </Button>
          <Button onClick={handleDelete} type="deleteLarge">
            {t.results.delete}
          </Button>
        </div>
      </div>
    </>
  );
}

export default KcalStats;
