import styles from "./CostSheet.module.css";
import { useState } from "react";
import t, { formatNumber } from "../../i18n";

const s = t.home.sheet;
const total = s.rows.reduce((sum, row) => sum + row.cost, 0);

// A small working example of a costed dish: moving the price updates the food cost
function CostSheet() {
  const [price, setPrice] = useState(13);
  const foodCost = (total / price) * 100;

  return (
    <div className={styles.sheet}>
      <div className={styles.head}>
        <h2>{s.name}</h2>
        <span>{s.portion}</span>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">{s.ingredient}</th>
            <th scope="col">{s.dose}</th>
            <th scope="col">{s.cost}</th>
          </tr>
        </thead>
        <tbody>
          {s.rows.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td>{row.dose}</td>
              <td>{formatNumber(row.cost)} €</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={2}>
              {s.total}
            </th>
            <td>{formatNumber(total)} €</td>
          </tr>
        </tfoot>
      </table>

      <div className={styles.price}>
        <label htmlFor="example-price">{s.price}</label>
        <strong>{formatNumber(price)} €</strong>
        <input
          id="example-price"
          type="range"
          min="6"
          max="24"
          step="0.5"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          aria-valuetext={`${formatNumber(price)} €`}
        />
      </div>

      <div className={styles.result}>
        <p>{s.result}</p>
        <output htmlFor="example-price">{formatNumber(foodCost, 1)}%</output>
        <div className={styles.bar} aria-hidden="true">
          <span style={{ width: `${foodCost}%` }} />
        </div>
        <p className={styles.rest}>
          {s.rest}: <strong>{formatNumber(price - total)} €</strong>
        </p>
      </div>

      <p className={styles.note}>{s.note}</p>
    </div>
  );
}

export default CostSheet;
