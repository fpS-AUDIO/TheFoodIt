// Email shown in the legal pages. Leave it empty to show only the social links.
// It becomes public: write here only an address the owner has chosen to publish.
export const contactEmail = "";

const social =
  "[Telegram](https://t.me/MrAlex_OFF) o [Instagram](https://www.instagram.com/mr.alex_i/)";

// "scrivimi ..." in Italian, with links in the RichText format
export const contactIt = contactEmail
  ? `scrivimi a [${contactEmail}](mailto:${contactEmail}), su ${social}`
  : `scrivimi su ${social} (un indirizzo email arriverà più avanti)`;
