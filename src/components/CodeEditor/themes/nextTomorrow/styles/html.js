import { tags as t } from "@lezer/highlight";
import { commonStyles } from "./common";
import { color } from "@codemirror/theme-one-dark";

export const htmlStyles = [
  ...commonStyles,

  { tag: t.tagName, color: "#b01a29"},
  // { tag: t.tagName, color: "#0d85e0" },
  // { tag: t.documentMeta, color: "#8f0727" },
  { tag: t.meta, color: "#6e6d6d" },
  // { tag: t.name, color: "#ffff" },


  { tag: t.attributeName, color: "#c76f0c" },
  { tag: t.attributeValue, color: "#067D17" },

  { tag: t.comment, color: "#8e908c" },


  { tag: t.string, color: "#718C00" },


  //for css
  { tag: [t.variableName, t.propertyName], color: "#C82829" },

  // { tag: t.tagName, color: "#990f39" },
  { tag: t.className, color: "#6f42c1" },
  // { tag: t.attributeValue, color: "#C1121F" },
  { tag: t.propertyName, color: "#0451a5" },
  { tag: t.labelName, color: "#C1121F" }, //id
  { tag: t.operator, color: "#C1121F" },
  { tag: t.color, color: "#0f766e" },
  { tag: t.keyword, color: "#d47a04" },
  { tag: t.number, color: "#a31515" },
  { tag: t.comment, color: "#708090" },
  { tag: t.className, color: "#e82727" },

  { tag: t.brace, color: "#232c4a" },
];