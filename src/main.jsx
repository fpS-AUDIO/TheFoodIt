
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";
import removeOldData from "./store/removeOldData";

// The fonts are hosted with the site: no request is sent to Google
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
// Barlow Condensed: only for titles
import "@fontsource/barlow-condensed/latin-700.css";

import "./index.css";

removeOldData();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
