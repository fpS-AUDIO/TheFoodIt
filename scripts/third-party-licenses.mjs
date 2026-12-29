// Collects the licenses of the libraries and fonts published with the site.
// Run it with "npm run licenses" every time a dependency changes.
import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const folders = execSync("npm ls --omit=dev --all --parseable", {
  encoding: "utf8",
})
  .split(/\r?\n/)
  .filter((folder) => folder.includes("node_modules"));

const missing = [];
const sections = [...new Set(folders)].sort().map((folder) => {
  const pkg = JSON.parse(readFileSync(path.join(folder, "package.json"), "utf8"));
  const file = readdirSync(folder).find((name) => /^(licen[sc]e|copying)/i.test(name));
  const text =
    file && existsSync(path.join(folder, file))
      ? readFileSync(path.join(folder, file), "utf8").trim()
      : "License text not included in the package.";
  if (!file) missing.push(`${pkg.name} (${pkg.license})`);
  return `${pkg.name} ${pkg.version}\nLicense: ${pkg.license ?? "see below"}\n\n${text}`;
});

const line = "\n\n" + "=".repeat(72) + "\n\n";
writeFileSync(
  "public/third-party-licenses.txt",
  ["THIRD-PARTY LICENSES\n\nTheFoodIt uses the following software and fonts.", ...sections].join(line) + "\n"
);
console.log(`${sections.length} packages. Without license file: ${missing.join(", ") || "none"}`);
