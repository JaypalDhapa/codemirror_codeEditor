import { DEFAULT_DOCS } from "../config/defaultDocs.js";

export const CODE_KEY = "webide_code_v3";

export const loadCode = () => {
  try {
    return {
      ...DEFAULT_DOCS,
      ...JSON.parse(sessionStorage.getItem(CODE_KEY) || "{}"),
    };
  } catch {
    return { ...DEFAULT_DOCS };
  }
};

export const saveCode = (d) => {
  try {
    sessionStorage.setItem(CODE_KEY, JSON.stringify(d));
  } catch {}
};