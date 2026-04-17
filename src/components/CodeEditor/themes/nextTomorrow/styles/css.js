import { tags as t } from "@lezer/highlight";
import { commonStyles } from "./common";

export const cssStyles = [
  ...commonStyles,

  { tag: t.tagName, color: "#990f39" },
  { tag: t.className, color: "#6f42c1" },
  { tag: t.attributeValue, color: "#C1121F" },
  { tag: t.propertyName, color: "#0451a5" },
  { tag: t.labelName, color: "#C1121F" }, //id
  { tag: t.operator, color: "#C1121F" },
  { tag: t.color, color: "#0f766e" },
  { tag: t.keyword, color: "#d47a04" },
  { tag: t.number, color: "#a31515" },
  { tag: t.comment, color: "#8e908c" },
  { tag: t.className, color: "#e82727" },


  { tag: t.variableName, color: "#ad2405" },



  { tag: t.brace, color: "#232c4a" },

  


 


  { tag: t.string, color: "#718C00" },
]; 