import { Compartment } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { oneDark } from "@codemirror/theme-one-dark";
import { tomorrow } from "thememirror";
import { nextTomorrow } from "../themes/nextTomorrow/index.js";

export const themeCompartment = new Compartment();
export const customThemeCompartment = new Compartment();

export const getCustomTheme = (theme) =>
  EditorView.theme({
    "&": {
      fontSize: "14px",
      height: "100%",
      backgroundColor: theme === "dark" ? "#1e1e1e" : "#ffffff",
      color: theme === "dark" ? "#ffffff" : "#000000",
    },

    ".cm-scroller": {
      overflow: "auto",
      fontFamily: "monospace",
    },

    ".cm-content": {
      lineHeight: "1.6",
    },

    ".cm-cursor": {
      borderLeft: `2px solid ${
        theme === "dark" ? "#ffffff" : "#0066cc"
      }`,
    },

    ".cm-activeLine": {
      backgroundColor:
        theme === "dark" ? "#2a2d2e" : "#f0f7ff",
    },

    ".cm-selectionBackground, ::selection": {
      backgroundColor:
        theme === "dark" ? "#264f78" : "#add6ff",
    },

    ".cm-gutters": {
      backgroundColor:
        theme === "dark" ? "#1e1e1e" : "#f7f7f7",
      color: theme === "dark" ? "#858585" : "#333",
      borderRight: "1px solid var( --color-gutter-border)",
      paddingLeft: "6px",
    paddingRight: "6px"
    },
    " .cm-gutterElement": {
      // padding:"30px !important"
    },
   

    
  });

export { oneDark, tomorrow,nextTomorrow };