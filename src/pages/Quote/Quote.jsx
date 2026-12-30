import shared from "../../features/CostTool/CostPage.module.css";
import styles from "./Quote.module.css";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";

// general components
import Accordion from "../../components/Accordion/Accordion";
import Disclairmer from "../../components/Disclairmer/Disclairmer";
import Field from "../../components/Field/Field";
import NumberInput from "../../components/NumberInput/NumberInput";

// feature components
import { beverageStorage } from "../../features/BeverageCost/beverageStorage";
import SheetArchive from "../../features/CostTool/SheetArchive";
import { useResultVisible } from "../../features/CostTool/useResultVisible";
import { useSheets } from "../../features/CostTool/useSheets";
import { createId } from "../../features/FoodCost/foodCostModel";
import { foodCostStorage } from "../../features/FoodCost/foodCostStorage";
import ExtrasEditor from "../../features/Quote/ExtrasEditor";
import MenuEditor from "../../features/Quote/MenuEditor";
import QuoteResult from "../../features/Quote/QuoteResult";
import {
  calculateQuote,
  cleanQuote,
  compareGuests,
  createNextQuote,
  isQuoteEmpty,
} from "../../features/Quote/quoteModel";
import quoteTool from "../../features/Quote/quoteTool";

// texts
import t from "../../i18n/quote";
import { formatNumber } from "../../i18n";

// The quote for a group or an event. What the user writes is on the left, the
// private result on the right; the customer only receives the PDF.
function Quote() {
  const { sheet: quote, status, update, handleChange, show, archiveProps } = useSheets({
    tool: quoteTool,
    createNew: createNextQuote,
    firstFieldId: "event-name",
  });
  const { resultRef, isResultVisible } = useResultVisible();
  // the saved dishes and drinks: their cost is always the one of today
  const [library] = useState(() => ({
    food: foodCostStorage.read(),
    drink: beverageStorage.read(),
  }));

  const result = useMemo(() => calculateQuote(quote, library), [quote, library]);
  const comparison = useMemo(() => compareGuests(quote, library), [quote, library]);

  // ----- the fields: every one has the name of its data -----

  const input = (name, label, props = {}) => {
    const { hint, suffix, className, ...rest } = props;
    const isNumber = !rest.type && !rest.rows;
    const Tag = rest.rows ? "textarea" : "input";
    return (
      <Field
        id={rest.id ?? name}
        label={label}
        hint={hint}
        suffix={suffix}
        className={className}
        render={(field) =>
          isNumber ? (
            <NumberInput
              {...field}
              {...rest}
              name={name}
              maxLength={10}
              value={quote[name]}
              onChange={handleChange}
            />
          ) : (
            <Tag
              {...field}
              {...rest}
              name={name}
              autoComplete="off"
              value={quote[name]}
              onChange={handleChange}
            />
          )
        }
      />
    );
  };

  function changeList(name) {
    return (change) => update((current) => ({ ...current, [name]: change(current[name]) }));
  }

  // ----- actions -----

  function handleExample() {
    show(
      cleanQuote({
        ...createNextQuote(quote),
        ...t.example,
        id: createId(),
        updatedAt: Date.now(),
      }),
      true
    );
    toast(t.exampleNote);
  }

  function stop(message, fieldId) {
    toast.error(message);
    document.getElementById(fieldId)?.focus();
  }

  async function handlePdf(isStaff) {
    if (result.guests.adults === 0) return stop(t.pdf.needGuests, "adults");
    if (result.incomplete > 0) {
      const row = [...result.menu, ...result.extras].find(
        (item) => item.status === "incomplete"
      );
      return stop(t.pdf.needComplete, `name-${row.id}`);
    }
    // who sells has to say who and where it is (Codice del consumo, art. 48)
    if (!isStaff && !quote.business.trim()) return stop(t.pdf.needBusiness, "business");
    if (!isStaff && !quote.businessContacts.trim())
      return stop(t.pdf.needBusiness, "businessContacts");
    if (!isStaff && result.price === null) return stop(t.pdf.needPrice, "price");
    if (!isStaff && result.vat === null) return stop(t.pdf.needVat, "vat");
    try {
      // the PDF library is heavy: it is downloaded only when needed
      const { createClientPdf, createStaffPdf } = await import(
        "../../features/Quote/quotePdf"
      );
      const { hasUnknownCharacters } = isStaff
        ? await createStaffPdf(quote, result, library)
        : await createClientPdf(quote, result);
      if (hasUnknownCharacters) toast(t.pdf.characters);
    } catch {
      toast.error(t.pdf.error);
    }
  }

  const { event, guests, terms } = t;
  const line = { type: "text", maxLength: 80 };

  return (
    <div className={shared.page}>
      <div className={shared.intro}>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
      </div>

      <SheetArchive {...archiveProps} />

      <div className={shared.columns}>
        <div className={shared.form}>
          <section className={shared.section}>
            <h2>{event.title}</h2>
            <div className={styles.fields}>
              {input("name", event.name, {
                ...line,
                id: "event-name",
                placeholder: event.namePlaceholder,
                className: styles.full,
              })}
              {input("date", event.date, { type: "date" })}
              {input("time", event.time, { type: "time" })}
              {input("place", event.place, { ...line, className: styles.wide })}
              {input("client", event.client, { ...line, className: styles.half })}
              {input("clientContacts", event.clientContacts, {
                type: "text",
                maxLength: 200,
                className: styles.half,
              })}
              <p className={styles.hint}>{event.clientHint}</p>
              {input("business", event.business, { ...line, className: styles.half })}
              {input("businessContacts", event.businessContacts, {
                type: "text",
                maxLength: 200,
                className: styles.half,
              })}
              <p className={styles.hint}>{event.businessHint}</p>
            </div>
          </section>

          <section className={shared.section}>
            <h2>{guests.title}</h2>
            <div className={styles.fields}>
              {input("adults", guests.adults, { placeholder: "50" })}
              {input("children", guests.children, { placeholder: "0" })}
              {input("childShare", guests.childShare, { suffix: "%" })}
              <p className={styles.hint}>{guests.childHint}</p>
              {input("staff", guests.staff, { placeholder: "0" })}
              {input("free", guests.free, { placeholder: "0" })}
              <p className={styles.hint}>{guests.freeHint}</p>
              {input("diets", guests.diets, {
                type: "text",
                maxLength: 500,
                placeholder: guests.dietsPlaceholder,
                hint: guests.dietsHint,
                className: styles.full,
              })}
            </div>
          </section>

          <section className={shared.section}>
            <h2>{t.menu.title}</h2>
            <p className={shared.hint}>{t.menu.hint}</p>
            <MenuEditor
              key={quote.id}
              items={quote.menu}
              rows={result.menu}
              library={library}
              onChange={changeList("menu")}
            />
          </section>

          <section className={shared.section}>
            <h2>{t.extras.title}</h2>
            <p className={shared.hint}>
              {t.extras.hint} {t.extras.quantityHint}
            </p>
            <ExtrasEditor
              key={quote.id}
              items={quote.extras}
              rows={result.extras}
              vat={quote.vat}
              onChange={changeList("extras")}
            />
          </section>

          <section className={shared.section}>
            <h2>{terms.title}</h2>
            <div className={styles.fields}>
              {input("price", terms.price, { suffix: "€" })}
              {input("vat", terms.vat, { suffix: "%" })}
              <p className={styles.hint}>{terms.vatHint}</p>
              {input("expires", terms.expires, { type: "date" })}
              {input("deposit", terms.deposit, { suffix: "%" })}
              {input("minimum", terms.minimum)}
              {input("confirmBy", terms.confirmBy, { type: "date" })}
              {input("payment", terms.payment, {
                type: "text",
                maxLength: 200,
                placeholder: terms.paymentPlaceholder,
                className: styles.full,
              })}
              {input("terms", terms.text, {
                rows: 5,
                maxLength: 3000,
                placeholder: terms.placeholder,
                hint: terms.hint,
                className: styles.full,
              })}
            </div>
          </section>
        </div>

        <div id="result" ref={resultRef} className={shared.result}>
          <QuoteResult
            quote={quote}
            result={result}
            comparison={comparison}
            status={status}
            onChange={handleChange}
            onExample={isQuoteEmpty(quote) ? handleExample : null}
            onPdf={handlePdf}
          />
        </div>

        {result.total !== null && !isResultVisible && (
          <a className={shared.bar} href="#result">
            <span>
              {t.results.total} <strong>{formatNumber(result.total)} €</strong>
            </span>
            <span>
              {t.results.margin}{" "}
              <strong>
                {result.marginShare === null
                  ? "—"
                  : `${formatNumber(result.marginShare, 1)}%`}
              </strong>
            </span>
            <span className={shared.barLink}>{t.results.seeResult}</span>
          </a>
        )}
      </div>

      <div className={shared.faq}>
        <Accordion topics={t.faq} />
      </div>
      <Disclairmer message={t.disclaimer} />
    </div>
  );
}

export default Quote;
