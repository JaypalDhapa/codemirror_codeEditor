import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
} from "@codemirror/view";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { autocompletion, closeBrackets } from "@codemirror/autocomplete";
import { bracketMatching } from "@codemirror/language";
import {
  oneDark,
  tomorrow,
  nextTomorrow,
  themeCompartment,
  customThemeCompartment,
  getCustomTheme,
} from "../config/theme.js";



export const getExtensions = (lang, theme) => [
  lineNumbers(),
  keymap.of([...defaultKeymap, ...historyKeymap]),
  history(),
  { html, css, javascript }[lang]?.() ?? html(),
  // myTheme,
  customThemeCompartment.of(getCustomTheme(theme)),
  themeCompartment.of(theme === "dark" ? oneDark : nextTomorrow(lang)),
  // themeCompartment.of(theme === "dark" ? oneDark : tomorrow),
  // theme === "dark" ? oneDark : tomorrow,
  // tomorrow,
  // oneDark,
  highlightActiveLine(),
  autocompletion(),
  closeBrackets(),
  bracketMatching(),
];
