import React from "react";
import { Play, CircleDot, Sun, Moon } from "lucide-react";
import { LANGS } from "../config/langs";
import styles from "./CodeEditor.module.css";

export default function Toolbar({
  lang,
  setLang,
  theme,
  toggleTheme,
  pxSize,
  pendingChanges,
  mobileTab,
  setMobileTab,
  splitPct,
  setSplitPct,
  onRun,
}) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.langTabs}>
        {LANGS.map((l) => (
          <button
            key={l.value}
            className={`${styles.langTab} ${
              lang === l.value ? styles.langTabActive : ""
            }`}
            onClick={() => {
              setLang(l.value);
              if (mobileTab === "preview") {
                setMobileTab("code");
              }
            }}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className={styles.toolbarRight}>
        <div onClick={toggleTheme} style={{ cursor: "pointer" }}>
          {theme === "dark" ? (
            <Sun style={{ color: "var(--color-icon)" }} />
          ) : (
            <Moon style={{ color: "var(--color-icon" }} />
          )}
        </div>
        {pxSize.w > 0 && (
          <span className={styles.sizeLabel}>
            {pxSize.w} × {pxSize.h}
          </span>
        )}
        <button
          className={`${styles.runBtn} ${
            pendingChanges ? styles.runBtnPending : ""
          }`}
          onClick={() => {
            onRun();

            // const MIN = 15;
            const MAX = 90;
            // if (splitPct < MIN){
            //   setSplitPct(50)
            // }
            if(splitPct > MAX){
              setSplitPct(50)
            }
          }}
        >
          {pendingChanges ? (
            <>
              <CircleDot width={17} /> Run
            </>
          ) : (
            <>
              <Play width={17} /> Run
            </>
          )}
        </button>
      </div>
    </div>
  );
}
