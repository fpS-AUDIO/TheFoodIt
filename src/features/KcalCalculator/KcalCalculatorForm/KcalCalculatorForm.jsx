import styles from "./KcalCalculatorForm.module.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  clearErrorMessage,
  setErrorMessage,
} from "../../../store/slices/appLayoutSlice";
import { setUserKcalData } from "../../../store/slices/kcalCalculatorSlice";

import Button from "../../../components/Button/Button";
import NumberInput from "../../../components/NumberInput/NumberInput";
import t from "../../../i18n/kcal";

// multipliers of the basal metabolic rate, from the least to the most active
const activityLevels = ["1.2", "1.375", "1.55", "1.725", "1.9"];

function KcalCalculatorForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // component's local state
  const [formData, setFormData] = useState({
    gender: "",
    height: "",
    weight: "",
    age: "",
    pal: "",
    goal: "",
  });

  // to manage controlled elements
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  //   function to reset the form to initial state
  function resetFormData() {
    setFormData({
      gender: "",
      height: "",
      weight: "",
      age: "",
      pal: "",
      goal: "",
    });
  }

  // form submit function
  function handleSubmit(e) {
    e.preventDefault();

    // first reset error
    dispatch(clearErrorMessage());

    // guard clause check the data for zeros
    if (
      !(Number(formData.weight) > 0) ||
      !(Number(formData.height) > 0) ||
      !(Number(formData.age) > 0) ||
      !(Number(formData.pal) > 0)
    ) {
      dispatch(setErrorMessage(t.errors.zero));
      return;
    }

    // guard clause check the data if 18+
    if (Number(formData.age) < 18) {
      dispatch(
        setErrorMessage(
          t.errors.adult
        )
      );
      return;
    }

    // guard clause for reasonable values
    if (
      Number(formData.weight) < 30 ||
      Number(formData.weight) > 300 ||
      Number(formData.height) < 100 ||
      Number(formData.height) > 250 ||
      Number(formData.age) < 18 ||
      Number(formData.age) > 100
    ) {
      dispatch(
        setErrorMessage(
          t.errors.realistic
        )
      );

      return;
    }

    // creating new object with correctly formatted data
    const userDataForm = {
      gender: formData.gender,
      height: Number(formData.height),
      weight: Number(formData.weight),
      age: Number(formData.age),
      pal: Number(formData.pal),
      goal: formData.goal,
    };

    // update the global state with form data

    dispatch(setUserKcalData(userDataForm));

    // reset the form
    resetFormData();

    // change route automatically
    navigate("/kcalcalculator/stats");
  }

  return (
    <div className={styles.formContainer}>
      <form className={styles.calculatorForm} onSubmit={handleSubmit}>
        <h2 className={styles.title}>
          {t.form.title}
        </h2>
        <h3 className={styles.titleSecondary}>
          {t.form.subtitle}
        </h3>

        <div className={styles.formRadioRow}>
          <p className={styles.formLabel}>{t.form.gender}</p>
          <div className={styles.radioRowChoices}>
            <div className={styles.radioRowChoice}>
              <input
                required
                className={styles.customRadioInput}
                type="radio"
                id="male"
                name="gender"
                value="male"
                checked={formData.gender === "male"}
                onChange={handleChange}
              />
              <label className={styles.formLabel} htmlFor="male">
                {t.genders.male}
              </label>
            </div>
            <div className={styles.radioRowChoice}>
              <input
                className={styles.customRadioInput}
                type="radio"
                id="female"
                name="gender"
                value="female"
                checked={formData.gender === "female"}
                onChange={handleChange}
              />
              <label className={styles.formLabel} htmlFor="female">
                {t.genders.female}
              </label>
            </div>
          </div>
        </div>

        <div className={styles.formRow}>
          <label className={styles.formLabel} htmlFor="height">
            {t.form.height}
          </label>
          <NumberInput
            id="height"
            name="height"
            required
            className={styles.formInput}
            placeholder="cm"
            value={formData.height}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formRow}>
          <label className={styles.formLabel} htmlFor="weight">
            {t.form.weight}
          </label>
          <NumberInput
            id="weight"
            name="weight"
            required
            className={styles.formInput}
            placeholder="kg"
            value={formData.weight}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formRow}>
          <label className={styles.formLabel} htmlFor="age">
            {t.form.age}
          </label>
          <NumberInput
            id="age"
            name="age"
            required
            className={styles.formInput}
            placeholder={t.form.years}
            value={formData.age}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formSelectRow}>
          <label className={styles.formLabel} htmlFor="pal">
            {t.form.activity}
          </label>
          <select
            id="pal"
            required
            name="pal"
            value={formData.pal}
            onChange={handleChange}
          >
            <option value="">{t.form.choose}</option>
            {activityLevels.map((level) => (
              <option key={level} value={level}>
                {t.activity[level]}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formSelectRow}>
          <label className={styles.formLabel} htmlFor="goal">
            {t.form.goal}
          </label>
          <select
            id="goal"
            required
            name="goal"
            value={formData.goal}
            onChange={handleChange}
          >
            <option value="">{t.form.choose}</option>
            {Object.entries(t.goals).map(([goal, name]) => (
              <option key={goal} value={goal}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <p className={styles.notFor}>{t.form.notFor}</p>

        <div className={styles.btnContainer}>
          <Button type={"submit"}>{t.form.submit}</Button>
        </div>
      </form>
    </div>
  );
}

export default KcalCalculatorForm;
