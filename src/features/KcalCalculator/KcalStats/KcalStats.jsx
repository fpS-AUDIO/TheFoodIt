import styles from "./KcalStats.module.css";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";


import {
  calculateBMI,
  calculateBMR,
  calculateTDEE,
  calculateMacronutrientDistribution,
} from "./calculateHelpers";

import Button from "../../../components/Button/Button";
import t from "../../../i18n/kcal";
import { formatNumber } from "../../../i18n";

function KcalStats() {
  const kcalCalculator = useSelector((store) => store.kcalCalculator);

  // calculating local state with helper function basing on global state
  const [statsResults, setStatsResults] = useState({
    bmi: null,
    bmr: null,
    tdee: null,
    tdeeWithTEF: null,
    macronutrientsDistribution: {
      carbs: null,
      proteins: null,
      fats: null,
    },
  });

  // effect to calculate the statsResults
  useEffect(() => {
    function updateStats(dataStats) {
      const bmi = calculateBMI(dataStats);
      const bmr = calculateBMR(dataStats);
      const { tdee, tdeeWithTEF } = calculateTDEE(
        bmr,
        dataStats.pal,
        dataStats.goal
      );
      const macronutrientDistribution = calculateMacronutrientDistribution(
        dataStats,
        tdeeWithTEF
      );

      setStatsResults({
        bmi,
        bmr,
        tdee,
        tdeeWithTEF,
        macronutrientsDistribution: macronutrientDistribution,
      });
    }

    if (kcalCalculator.isUserKcalFormDataLoaded) {
      updateStats(kcalCalculator.userKcalFormData);
    }
  }, [
    kcalCalculator.isUserKcalFormDataLoaded,
    kcalCalculator.userKcalFormData,
  ]);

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
              {t.results.weightNotice}
            </p>
          </div>
        )}

        <h2 className={styles.subTitle}>{t.results.kcal}</h2>

        <div className={styles.subContainer}>
          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.bmi}: </p>
            <p>
              {statsResults.bmi !== null
                ? formatNumber(statsResults.bmi)
                : t.results.calculating}
            </p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.bmr}: </p>
            <p>
              {statsResults.bmr !== null
                ? `${formatNumber(statsResults.bmr, 0)} kcal`
                : t.results.calculating}
            </p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.tdee}: </p>
            <p>
              {statsResults.tdee !== null
                ? `${formatNumber(statsResults.tdee, 0)} kcal`
                : t.results.calculating}
            </p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.tdeeWithTef}: </p>
            <p>
              {statsResults.tdeeWithTEF !== null
                ? `${formatNumber(statsResults.tdeeWithTEF, 0)} kcal`
                : t.results.calculating}
            </p>
          </div>
        </div>

        <h2 className={styles.subTitle}>{t.results.macros}</h2>
        <div className={styles.subContainer}>
          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.carbs}: </p>
            <p>{statsResults.macronutrientsDistribution.carbs} g</p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.proteins}: </p>
            <p>{statsResults.macronutrientsDistribution.proteins} g</p>
          </div>

          <div className={styles.statsRow}>
            <p className={styles.label}>{t.results.fats}: </p>
            <p>{statsResults.macronutrientsDistribution.fats} g</p>
          </div>
        </div>

        <div className={styles.btnBox}>
          <Button onClick={handleGeneratePDF} type="cta">
            {t.results.pdf}
          </Button>
        </div>
      </div>
    </>
  );
}

export default KcalStats;
