import styles from "./PrivacyPolicy.module.css";

import ButtonBack from "../../components/ButtonBack/ButtonBack";
import Footer from "../../components/Footer/Footer";

function PrivacyPolicy() {
  return (
    <div className={styles.wrapper}>
      <ButtonBack />

      <h2 className={styles.mainTitle}>Privacy Policy</h2>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h3 className={styles.secondaryTitle}>In Short</h3>
        <ul>
          <li>What you type into the tools stays in your browser.</li>
          <li>I do not receive it, see it or sell it.</li>
          <li>There are no accounts, advertising, analytics or profiling.</li>
        </ul>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h3 className={styles.secondaryTitle}>Who Is Responsible</h3>
        <p className={styles.content}>
          This site is run by Alexander Ivanov, who is the data controller for
          the processing described on this page. You can find how to reach me in
          the &quot;Contact&quot; section below.
        </p>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h3 className={styles.secondaryTitle}>Data Saved in Your Browser</h3>
        <p className={styles.content}>
          The site uses your browser&apos;s local storage, a small archive on
          your own device, only to make the tools you ask for work:
        </p>
        <ul>
          <li>
            Food Cost: your last calculation (dish, ingredients, quantities and
            prices).
          </li>
          <li>
            kCalculator: the data you enter (gender, height, weight, age,
            activity level and goal).
          </li>
          <li>Your theme choice (dark or light).</li>
          <li>The fact that you have closed the privacy notice.</li>
        </ul>
        <p className={styles.content}>
          Recipe Scaler and Unit Converter do not save what you type. The PDF
          files are created on your device. If local storage is not available,
          the data is kept only until you close or reload the page.
        </p>
        <p className={styles.content}>
          This data is not sent to me or to other companies. It stays in your
          browser until you delete it. Anyone who uses the same device and
          browser may be able to see it.
        </p>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h3 className={styles.secondaryTitle}>Hosting and Technical Data</h3>
        <p className={styles.content}>
          The site is hosted by{" "}
          <a target="_blank" href="https://www.netlify.com/privacy/" rel="noopener noreferrer">
            Netlify
          </a>
          . Like any web host, it receives the technical data needed to show you
          the pages and keep them secure, such as your IP address, browser type
          and the time of the request. The legal basis is the legitimate
          interest in providing a working and secure site. Netlify is based in
          the United States, so this data may be processed outside the European
          Economic Area. See its privacy page for details on retention and
          safeguards.
        </p>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h3 className={styles.secondaryTitle}>Cookies and External Services</h3>
        <ul>
          <li>The site does not use advertising or tracking cookies.</li>
          <li>
            Fonts and software libraries are hosted together with the site and
            do not send your data to other companies.
          </li>
          <li>
            Links to other sites (for example Instagram, Telegram, Discord,
            GitHub or Pexels) open services with their own privacy rules.
          </li>
        </ul>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h3 className={styles.secondaryTitle}>If You Contact Me</h3>
        <p className={styles.content}>
          If you write to me, I use your message and contact name only to reply
          to you. The service you choose for writing also processes your data
          under its own privacy policy.
        </p>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h3 className={styles.secondaryTitle}>Your Rights</h3>
        <ul>
          <li>
            You can delete all the data saved by the tools at any time from the
            Settings page or from your browser settings.
          </li>
          <li>
            Under the GDPR you can ask for access, correction, deletion,
            restriction or portability of your personal data, and you can object
            to its processing. Because the data entered in the tools never
            reaches me, I cannot see it or recover it for you.
          </li>
          <li>
            You can lodge a complaint with your data protection authority. In
            Italy it is the{" "}
            <a target="_blank" href="https://www.garanteprivacy.it/" rel="noopener noreferrer">
              Garante per la protezione dei dati personali
            </a>
            .
          </li>
        </ul>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h3 className={styles.secondaryTitle}>Minors</h3>
        <p className={styles.content}>
          The site is not aimed at children. The kCalculator is only for adults
          (18+).
        </p>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h3 className={styles.secondaryTitle}>Use of Artificial Intelligence</h3>
        <p className={styles.content}>
          Part of the code and texts of this site was created with the help of AI
          tools. The data you enter in the calculators is not sent to any AI
          service.
        </p>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h3 className={styles.secondaryTitle}>Contact</h3>
        <p className={styles.content}>
          For any question about this page or your data, write to me on{" "}
          <a
            target="_blank"
            href="https://t.me/MrAlex_OFF"
            rel="noopener noreferrer"
          >
            Telegram
          </a>{" "}
          or{" "}
          <a
            target="_blank"
            href="https://www.instagram.com/mr.alex_i/"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          .
        </p>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h3 className={styles.secondaryTitle}>Changes to This Page</h3>
        <p className={styles.content}>
          If the site changes the way it handles data, this page will be updated
          together with the date below.
        </p>
      </div>

      <div className={`${styles.block}`}>
        <p className={styles.content}>Last updated: December 29, 2026</p>
      </div>

      <ButtonBack />

      <Footer />
    </div>
  );
}

export default PrivacyPolicy;
