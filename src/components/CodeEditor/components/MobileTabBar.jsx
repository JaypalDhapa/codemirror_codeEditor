import React from "react";
import { Code, TvMinimalPlay } from "lucide-react";
import styles from "./CodeEditor.module.css";

export default function MobileTabBar({ mobileTab, setMobileTab }) {
  return (
    <div className={styles.mobileTabs}>
      {["code", "preview"].map((t) => (
        <button
          key={t}
          className={`${styles.mobileTab} ${
            mobileTab === t ? styles.mobileTabActive : ""
          }`}
          onClick={() => setMobileTab(t)}
        >
          {t === "code" ? (<><Code width={20} /> Code</>) : (<><TvMinimalPlay width={20} /> Preview</>)}
        </button>
      ))}
    </div>
  );
}