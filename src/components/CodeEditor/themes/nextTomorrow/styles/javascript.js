import { tags as t } from "@lezer/highlight";
import { commonStyles } from "./common";
import { color } from "@codemirror/theme-one-dark";

export const javascriptStyles = [
  ...commonStyles,

  // { tag: [t.variableName, t.self], color: "#C82829" },
  // { tag: t.definition(t.variableName), color: "#4271AE" },

  {tag: t.variableName,color:"#c82829"},
  {tag: t.keyword,color:"#8c2fa8"},

  { tag: t.string, color: "#16a641" },
  { tag: t.comment, color: "#8e908c" },
  { tag: t.propertyName, color: "#c82829" },
  { tag: t.special(t.brace), color: "#8f5004" },


  { tag: t.number, color: "#8f5004" },
  { tag: t.bool, color: "#0f6280" },
  { tag: t.null, color: "#0f6280" },
  { tag: t.atom, color: "#0f6280" }, //MAN and Infinity


  { tag: t.function(t.definition(t.variableName)), color: "#1983bd" },

  { tag: t.className, color: "#c4700a" },
];


const name = undefined;

