import styles from "./UnitConverter.module.css";

import { useState } from "react";
import convert from "convert-units";

// React Redux and Store
import { useDispatch } from "react-redux";
import { setErrorMessage } from "../../store/slices/appLayoutSlice";

// general components
import FeatureIntro from "../../components/FeatureIntro/FeatureIntro";
import Button from "../../components/Button/Button";
import NumberInput from "../../components/NumberInput/NumberInput";

// texts
import t from "../../i18n/unitConverter";
import { formatNumber } from "../../i18n";

// the units a cook needs, in the order of the menu
const kitchenUnits = Object.keys(t.units);

// temperatures are the only units that can be zero or negative
const temperatureUnits = ["C", "F"];

function UnitConverter() {
  // local state
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("");
  const [toUnit, setToUnit] = useState("");
  const [result, setResult] = useState(null);

  const isTemperature = temperatureUnits.includes(fromUnit);

  // global state
  const dispatch = useDispatch();

  // the kitchen units that the first one can be converted to
  const possibleUnits = fromUnit
    ? convert()
        .from(fromUnit)
        .possibilities()
        .filter((unit) => unit !== fromUnit && t.units[unit])
    : [];

  function handleConversion() {
    if (!value || !fromUnit || !toUnit) {
      dispatch(setErrorMessage(t.errors.empty));
      return;
    }
    if (Number.isNaN(Number(value))) {
      dispatch(setErrorMessage(t.errors.number));
      return;
    }
    if (!isTemperature && Number(value) <= 0) {
      dispatch(setErrorMessage(t.errors.positive));
      return;
    }

    try {
      setResult(convert(Number(value)).from(fromUnit).to(toUnit));
    } catch (err) {
      dispatch(setErrorMessage(t.errors.impossible));
    }
  }

  function handleChangeSetValue(value) {
    setValue(() => value);
    setResult(() => null);
  }

  function handleChangeSetFromUnit(value) {
    setFromUnit(() => value);
    setResult(() => null);
    setToUnit(() => "");
  }

  function handleChangeSetToUnit(value) {
    setToUnit(() => value);
    setResult(() => null);
  }

  return (
    <>
      <FeatureIntro title={t.title}>{t.intro}</FeatureIntro>

      <div className={styles.wrapper}>
        <div className={styles.converterHeader}>
          <label className={styles.label} htmlFor="initialValue">
            {t.value}
          </label>
          <NumberInput
            id="initialValue"
            allowNegative={!fromUnit || isTemperature}
            name="initialValueNum"
            placeholder={t.placeholder}
            required
            value={value}
            onChange={(e) => handleChangeSetValue(e.target.value)}
            className={styles.inputNumber}
          />
          <select
            id="initialUnit"
            aria-label={t.from}
            name="initialUnitStr"
            required
            value={fromUnit}
            onChange={(e) => handleChangeSetFromUnit(e.target.value)}
            className={styles.inputSelect}
          >
            <option value="">{t.choose}</option>
            {kitchenUnits.map((unit) => (
              <option key={unit} value={unit}>
                {t.units[unit][0]}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.converterBody}>
          <label className={styles.label} htmlFor="targetUnit">
            {t.to}
          </label>
          <select
            id="targetUnit"
            name="targetUnit"
            value={toUnit}
            onChange={(e) => handleChangeSetToUnit(e.target.value)}
            className={styles.inputSelect}
          >
            <option value="">{t.choose}</option>
            {possibleUnits.map((unit) => (
              <option key={unit} value={unit}>
                {t.units[unit][0]}
              </option>
            ))}
          </select>
        </div>
        <Button type={"submitLarge"} onClick={handleConversion}>
          {t.submit}
        </Button>

        {result !== null && (
          <div className={styles.result} role="status">
            <p>
              <strong>{t.result}:</strong>
            </p>
            <p>
              {formatNumber(Number(value), 0, 4)} {t.units[fromUnit][1]} ={" "}
              {formatNumber(result, 2, result !== 0 && Math.abs(result) < 0.1 ? 4 : 2)}{" "}
              {t.units[toUnit][1]}
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default UnitConverter;
