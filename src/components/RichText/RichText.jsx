import { Link } from "react-router-dom";

// Shows a text where links are written as [text](address), so the translations
// stay in the i18n files. Addresses starting with "/" are pages of this site.
function RichText({ children }) {
  return children.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;

    const [, text, address] = link;
    const isPage = address.startsWith("/") && !address.endsWith(".txt");
    return isPage ? (
      <Link key={index} to={address}>
        {text}
      </Link>
    ) : (
      <a key={index} href={address} target="_blank" rel="noopener noreferrer">
        {text}
      </a>
    );
  });
}

export default RichText;
