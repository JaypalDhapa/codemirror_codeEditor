import createTheme from "./createTheme";
import { nextTomorrowSettings } from "./settings";

import { htmlStyles } from "./styles/html";
import { cssStyles } from "./styles/css";
import { javascriptStyles } from "./styles/javascript";

export const nextTomorrowHtml = createTheme({
  variant: "light",
  settings: nextTomorrowSettings,
  styles: htmlStyles,
});

export const nextTomorrowCss = createTheme({
  variant: "light",
  settings: nextTomorrowSettings,
  styles: cssStyles,
});

export const nextTomorrowJs = createTheme({
  variant: "light",
  settings: nextTomorrowSettings,
  styles: javascriptStyles,
});

export const nextTomorrow = (lang) => {
  if (lang === "html") return nextTomorrowHtml;
  if (lang === "css") return nextTomorrowCss;
  if (lang === "javascript") return nextTomorrowJs;

  return nextTomorrowHtml;
};