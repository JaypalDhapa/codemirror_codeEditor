import React, { useRef, useCallback, useState ,useEffect} from "react";

// ── Config ──────────────────────────────────────────
// styles
// import styles from "./components/CodeEditor.module.css";
import styles from './components/CodeEditor.module.css'

// ── Utils ────────────────────────────────────────────
import { loadCode } from "./utils/storage";
import { buildPreview } from "./utils/buildPreview";

// ── Hooks ────────────────────────────────────────────
import { useTheme } from "./hooks/useTheme";
import { useCodeMirror } from "./hooks/useCodeMirror";
import { usePreviewSize } from "./hooks/usePreviewSize";
import { useDragResize } from "./hooks/useDragResize";



// ── Components ───────────────────────────────────────
import Toolbar from "./components/Toolbar";
import MobileTabBar from "./components/MobileTabBar";
import SplitPane from "./components/SplitPane";

// ── Component ─────────────────────────────────────────
export default function CodeEditor() {
  const editorRef = useRef(null);
  const viewRef = useRef(null);
  const iframeRef = useRef(null);
  const splitRef = useRef(null);
  const handleRef = useRef(null);
  const previewRef = useRef(null);
  const docsRef = useRef(loadCode());
  const langRef = useRef("html");

  const [lang, setLang] = useState(()=> sessionStorage.getItem("lang") || "html");
  const [splitPct, setSplitPct] = useState(()=>{
    const saved = parseFloat(sessionStorage.getItem("splitPct") || "50");
    const MIN = 15;
    const MAX = 85;
    if (saved < MIN) return MIN;
    if (saved > MAX) return MAX;
    return saved;
  });
  const [pxSize, setPxSize] = useState({ w: 0, h: 0 });
  const [mobileTab, setMobileTab] = useState("code"); // "code" | "preview"
  const [pendingChanges, setPendingChanges] = useState(false);

  // ── Hooks ──
  const { theme, toggleTheme } = useTheme(viewRef,langRef);
  useCodeMirror(editorRef, viewRef, docsRef, langRef, lang, theme, setPendingChanges);
  usePreviewSize(previewRef, setPxSize);
  useDragResize(splitRef, handleRef, iframeRef, setSplitPct);

  // ── Refresh iframe (only called manually via Run button) ──
  const runPreview = useCallback(() => {
    if (iframeRef.current)
      iframeRef.current.srcdoc = buildPreview(docsRef.current);
    setPendingChanges(false);
  }, []);

  // Auto-run preview on first load
useEffect(() => {
  const id = setTimeout(() => {

    runPreview()
  }, 0);
  return () => clearTimeout(id);
}, []);

  return (
    <div className={styles.root}>
      <Toolbar
        lang={lang}
        setLang={setLang} 
        theme={theme}
        toggleTheme={toggleTheme}
        pxSize={pxSize}
        pendingChanges={pendingChanges}
        setMobileTab={setMobileTab}
        mobileTab={mobileTab}
        splitPct={splitPct}
        setSplitPct={setSplitPct}
        onRun={() => {
          runPreview();
          setMobileTab("preview");
        }}
      />

      <MobileTabBar mobileTab={mobileTab} setMobileTab={setMobileTab} />

      <SplitPane
        splitRef={splitRef}
        handleRef={handleRef}
        editorRef={editorRef}
        iframeRef={iframeRef}
        previewRef={previewRef}
        splitPct={splitPct}
        mobileTab={mobileTab}
      />
    </div>
  );
}