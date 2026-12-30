import styles from "./ResultsPanel.module.css";
import Button from "../../components/Button/Button";
import NumberInput from "../../components/NumberInput/NumberInput";
import { formatNumber } from "../../i18n";
import { formatCost, getMarginLabel } from "./formatCost";

// The ingredients that weigh the most, and the sum of the others
function mainShares(ingredients, rows, t) {
  const shares = rows
    .map((row, index) => ({
      id: row.id,
      name: ingredients[index].name.trim() || t.ingredients.row(index + 1),
      share: row.share ?? 0,
    }))
    .filter(({ share }) => share > 0)
    .sort((a, b) => b.share - a.share);
  if (shares.length <= 5) return shares;
  const others = shares.slice(4).reduce((sum, { share }) => sum + share, 0);
  return [...shares.slice(0, 4), { id: "others", name: t.results.others, share: others }];
}

function ResultsPanel({
  t,
  sheet,
  result,
  status,
  examples,
  onChange,
  onExample,
  onPdf,
}) {
  const text = t.results;
  const { portionCost, foodCost, margin, target, difference } = result;
  const shares = mainShares(sheet.ingredients, result.rows, t);

  if (result.count === 0)
    return (
      <div className={styles.sheet}>
        <h2 className={styles.title}>{text.title}</h2>
        <p className={styles.empty}>{text.empty}</p>
        {examples.length > 0 && text.startFrom && <p>{text.startFrom}</p>}
        {examples.length > 0 && (
          <div className={styles.examples}>
            {examples.map(({ label, sheet: example }) => (
              <button
                key={label}
                type="button"
                className={styles.secondary}
                onClick={() => onExample(example)}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    );

  return (
    <div className={styles.sheet}>
      <div className={styles.head}>
        <h2 className={styles.title}>{sheet.name.trim() || text.title}</h2>
      </div>

      <dl className={styles.lines}>
        <div>
          <dt>{text.totalCost}</dt>
          <dd>{formatCost(result.totalCost)}</dd>
        </div>
        <div className={styles.strong}>
          <dt>{text.portionCost}</dt>
          <dd>{portionCost === null ? "—" : formatCost(portionCost)}</dd>
        </div>
        {result.vat > 0 && result.netPrice !== null && (
          <div>
            <dt>{text.netPrice}</dt>
            <dd>{formatNumber(result.netPrice)} €</dd>
          </div>
        )}
      </dl>

      <div className={styles.band}>
        <p className={styles.bandLabel}>{text.foodCost}</p>
        <p className={styles.big}>
          {foodCost === null ? "—" : `${formatNumber(foodCost, 1)}%`}
        </p>

        {foodCost === null ? (
          <p className={styles.wide}>
            {portionCost === null ? text.noPortions : text.noPrice}
          </p>
        ) : (
          <>
            <div className={styles.bar} aria-hidden="true">
              <span style={{ width: `${Math.min(foodCost, 100)}%` }} />
              {target !== null && <i style={{ left: `${target}%` }} />}
            </div>
            {difference !== null && (
              <p className={styles.wide}>
                {difference < 0.05
                  ? text.within(formatNumber(target, 0, 1))
                  : text.over(formatNumber(difference, 1), formatNumber(target, 0, 1))}
              </p>
            )}
            <p className={styles.wide}>
              {getMarginLabel(result, text)}:{" "}
              <strong>{formatNumber(Math.abs(margin))} €</strong>
            </p>
          </>
        )}
      </div>

      {result.incomplete > 0 && (
        <p className={styles.warning}>{text.incomplete(result.incomplete)}</p>
      )}

      <div className={styles.actions}>
        <Button type="submitLarge" htmlType="button" onClick={() => onPdf(false)}>
          {t.pdf.full}
        </Button>
        <button type="button" className={styles.secondary} onClick={() => onPdf(true)}>
          {t.pdf.kitchen}
        </button>
        <p className={styles.status}>{t.status[status]}</p>
      </div>

      <div className={styles.target}>
        <label htmlFor="target">{text.target}</label>
        <div className={styles.targetField}>
          <NumberInput
            id="target"
            name="target"
            maxLength={5}
            aria-describedby="target-hint"
            value={sheet.target}
            onChange={onChange}
          />
          <span aria-hidden="true">%</span>
        </div>
        {result.suggestedPrice !== null && (
          <>
            <p>{result.vat > 0 ? text.targetPriceVat : text.targetPrice}</p>
            <p className={styles.price}>{formatNumber(result.suggestedPrice)} €</p>
            <button
              type="button"
              className={styles.secondary}
              onClick={() =>
                onChange({
                  target: { name: "price", value: result.suggestedPrice.toFixed(2) },
                })
              }
            >
              {text.usePrice}
            </button>
          </>
        )}
        <p id="target-hint" className={styles.hint}>
          {text.targetHint}
        </p>
      </div>

      {shares.length > 1 && (
        <div className={styles.shares}>
          <h3>{text.shares}</h3>
          <ul>
            {shares.map(({ id, name, share }) => (
              <li key={id}>
                <span>{name}</span>
                <span>{formatNumber(share, 0)}%</span>
                <span className={styles.shareBar} aria-hidden="true">
                  <span style={{ width: `${share}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ResultsPanel;
