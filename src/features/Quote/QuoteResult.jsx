import shared from "../CostTool/ResultsPanel.module.css";
import styles from "./QuoteResult.module.css";
import Button from "../../components/Button/Button";
import NumberInput from "../../components/NumberInput/NumberInput";
import RichText from "../../components/RichText/RichText";
import t from "../../i18n/quote";
import { formatNumber } from "../../i18n";
import { formatCost } from "../CostTool/formatCost";

const text = t.results;
const euro = (value) => `${formatNumber(value)} €`;
// the minimum is rounded up: one cent less would already be a loss
const minimum = (value) => euro(Math.ceil(value * 100 - 1e-6) / 100);

// The private side of the quote: costs, margin and the price to ask for
function QuoteResult({ quote, result, comparison, status, onChange, onExample, onPdf }) {
  const { margin, marginShare } = result;

  if (result.count === 0 || result.costPerPaying === null)
    return (
      <div className={shared.sheet}>
        <h2 className={shared.title}>{text.title}</h2>
        <p className={shared.empty}>{text.empty}</p>
        {onExample && (
          <button type="button" className={shared.secondary} onClick={onExample}>
            {text.example}
          </button>
        )}
      </div>
    );

  const lines = [
    [text.total, result.total, true],
    [text.net, result.vat > 0 ? result.net : null],
    [text.foodCost, result.cost - result.extrasCost],
    [text.extrasCost, result.extrasCost],
    [text.costPerPaying, result.costPerPaying],
  ].filter(([, value]) => value !== null);

  return (
    <div className={shared.sheet}>
      <h2 className={shared.title}>{text.title}</h2>
      <p className={styles.private}>{text.private}</p>

      <dl className={shared.lines}>
        {lines.map(([label, value, isStrong]) => (
          <div key={label} className={isStrong ? shared.strong : undefined}>
            <dt>{label}</dt>
            <dd>{formatCost(value)}</dd>
          </div>
        ))}
      </dl>

      <div className={shared.band}>
        <p className={shared.bandLabel}>{margin < 0 ? text.loss : text.margin}</p>
        <p className={shared.big}>
          {marginShare === null ? "—" : `${formatNumber(marginShare, 1)}%`}
        </p>
        <p className={shared.wide}>
          {margin === null ? (
            text.noPrice
          ) : (
            <>
              <strong>{euro(margin)}</strong> {text.marginNote}
            </>
          )}
        </p>
      </div>

      {result.incomplete > 0 && (
        <p className={shared.warning}>{text.incomplete(result.incomplete)}</p>
      )}

      <div className={shared.actions}>
        <Button type="submitLarge" htmlType="button" onClick={() => onPdf(false)}>
          {t.pdf.client}
        </Button>
        <button type="button" className={shared.secondary} onClick={() => onPdf(true)}>
          {t.pdf.staff}
        </button>
        <p className={shared.hint}>
          <RichText>{t.pdf.responsibility}</RichText>
        </p>
        <p className={shared.status}>{t.status[status]}</p>
      </div>

      <div className={shared.target}>
        <p>{text.minimum}</p>
        <p className={shared.price}>{minimum(result.minimumPrice)}</p>
        <label htmlFor="target">{text.target}</label>
        <div className={shared.targetField}>
          <NumberInput
            id="target"
            name="target"
            maxLength={5}
            aria-describedby="target-hint"
            value={quote.target}
            onChange={onChange}
          />
          <span aria-hidden="true">%</span>
        </div>
        {result.suggestedPrice > 0 && (
          <>
            <p>{text.suggested}</p>
            <p className={shared.price}>{euro(result.suggestedPrice)}</p>
            <button
              type="button"
              className={shared.secondary}
              onClick={() =>
                onChange({
                  target: { name: "price", value: result.suggestedPrice.toFixed(2) },
                })
              }
            >
              {text.use}
            </button>
          </>
        )}
        <p id="target-hint" className={shared.hint}>
          {text.targetHint}
        </p>
      </div>

      {comparison.length > 0 && (
        <div className={shared.shares}>
          <h3>{text.compare}</h3>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">{text.compareAdults}</th>
                <th scope="col">{text.compareMargin}</th>
                <th scope="col">{text.compareMinimum}</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.adults} className={row.isNow ? styles.now : undefined}>
                  <th scope="row">{row.adults}</th>
                  <td className={row.margin < 0 ? styles.loss : undefined}>
                    {row.margin === null ? "—" : `${formatNumber(row.margin, 0)} €`}
                  </td>
                  <td>{row.minimumPrice === null ? "—" : minimum(row.minimumPrice)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={shared.hint}>{text.compareHint}</p>
        </div>
      )}
    </div>
  );
}

export default QuoteResult;
