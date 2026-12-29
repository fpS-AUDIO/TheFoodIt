import styles from "./About.module.css";
import { Link } from "react-router-dom";


function About() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.mainTitle}>About TheFoodIt</h1>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h2 className={styles.secondaryTitle}>Introduction</h2>
        <p className={styles.content}>
          Welcome to TheFoodIt, a small set of free tools for chefs, cooks and
          anyone who loves cooking. It helps you with everyday kitchen maths:
          food cost, recipe portions, unit conversions and daily calorie
          estimates.
        </p>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h2 className={styles.secondaryTitle}>My Story</h2>
        <p className={styles.content}>
          Hi, I&apos;m Alexander Ivanov, a professional cook with more than 10
          years of experience in the kitchen.
        </p>
        <br />
        <p className={styles.content}>
          I started this project in the past, while I was studying web
          development. Today I don&apos;t remember programming very well, so I
          rely on the help of artificial intelligence (AI) tools to write the
          code and some of the texts of this site. The ideas and the choices
          come from my work in the kitchen.
        </p>
        <br />
        <p className={styles.content}>
          The tools can contain mistakes: please always check important results
          before using them.
        </p>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h2 className={styles.secondaryTitle}>My Vision</h2>
        <p className={styles.content}>
          I want TheFoodIt to stay simple, useful and respectful of your
          privacy. Step by step, I plan to add features that solve real kitchen
          problems. Your feedback helps me understand what to improve.
        </p>
      </div>

      <div className={`${styles.block} ${styles.blockUnderlined}`}>
        <h2 className={styles.secondaryTitle}>Credits</h2>
        <p className={styles.content}>
          The homepage video is by{" "}
          <a target="_blank" rel="noopener noreferrer" href="https://www.pexels.com/@cottonbro">
            cottonbro studio
          </a>{" "}
          and comes from{" "}
          <a target="_blank" rel="noopener noreferrer" href="https://www.pexels.com/video/a-serving-of-cooked-soybean-pod-in-a-bowl-3298718/">
            Pexels
          </a>
          . It has been resized and compressed. The site also uses open source
          software and fonts: see the{" "}
          <a target="_blank" rel="noopener noreferrer" href="/third-party-licenses.txt">
            third-party licenses
          </a>
          .
        </p>
      </div>

      <div className={styles.block}>
        <h2 className={styles.secondaryTitle}>Get in Touch</h2>
        <p className={styles.content}>
          I&apos;d love to hear from you! Whether you have feedback, questions,
          or simply want to connect, don&apos;t hesitate to reach out. Follow me
          on{" "}
          <a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/mr.alex_i/">
            Instagram
          </a>
          , join me on{" "}
          <a target="_blank" rel="noopener noreferrer" href="https://t.me/MrAlex_OFF">
            Telegram
          </a>
          , or contact me on{" "}
          <a target="_blank" rel="noopener noreferrer" href="https://discordapp.com/users/SAUDIO#5715">
            Discord
          </a>
          . Your input is invaluable in helping me improve TheFoodIt and make it
          the best it can be.
        </p>

        <br />
        <p className={styles.content}>
          For more details on how your data is handled, please review our{" "}
          <Link to="/privacypolicy">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}

export default About;
