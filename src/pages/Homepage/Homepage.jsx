import styles from "./Homepage.module.css";
import { Link } from "react-router-dom";

import Button from "../../components/Button/Button";
import CostSheet from "../../components/CostSheet/CostSheet";
import MiseEnPlace from "./MiseEnPlace";
import t from "../../i18n";

const { home } = t;

function Homepage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <h1>{home.title}</h1>
            <p>{home.intro}</p>
            <div className={styles.actions}>
              <Button type="accent" to="/foodcost">
                {home.cta}
              </Button>
              <a className={styles.heroLink} href="#strumenti">
                {home.ctaSecondary}
              </a>
            </div>
            <p className={styles.facts}>{home.facts}</p>
          </div>
          <CostSheet />
        </div>
      </section>

      <section className={styles.band}>
        <div className={styles.main}>
          <div className={styles.mainText}>
            <h2>{home.main.title}</h2>
            <p>{home.main.intro}</p>
            <Button type="cta" to="/foodcost">
              {home.main.cta}
            </Button>
            <p className={styles.small}>{home.main.note}</p>
          </div>
          <ol className={styles.steps}>
            {home.main.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="strumenti" className={`${styles.band} ${styles.raised}`}>
        <div className={styles.inner}>
          <h2>{home.tools.title}</h2>
          <p className={styles.lead}>{home.tools.intro}</p>
          <ul className={styles.tools}>
            {home.tools.items.map((tool) => (
              <li key={tool.to}>
                <div className={styles.toolText}>
                  <h3>
                    <Link to={tool.to}>{tool.title}</Link>
                  </h3>
                  <p>{tool.text}</p>
                </div>
                <p className={styles.example}>
                  <span>{tool.from}</span>
                  <span aria-hidden="true">→</span>
                  <strong>{tool.result}</strong>
                </p>
                <span className={styles.toolCta} aria-hidden="true">
                  {tool.cta}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.story}>
        <MiseEnPlace className={styles.picture} />
        <div className={styles.storyText}>
          <h2>{home.story.title}</h2>
          {home.story.text.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <Button type="ghost" to="/about">
            {home.story.cta}
          </Button>
        </div>
      </section>
    </>
  );
}

export default Homepage;
