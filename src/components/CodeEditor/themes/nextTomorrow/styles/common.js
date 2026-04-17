import { tags as t } from "@lezer/highlight";

export const commonStyles = [
  { tag: t.comment, color: "#8E908C" },
  { tag: [t.number, t.bool, t.null], color: "#F5871F" },
  { tag: t.keyword, color: "#8959A8" },
  { tag: t.operator, color: "#3E999F" },
];