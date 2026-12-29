import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export { PAGES, SITE_URL } from "./pages.js";

export const render = (page) => renderToString(createElement(App, { initialPage: page }));
