import { useEffect } from "react";

export const HANDLE_W = 6;

export const useDragResize = (splitRef, handleRef, iframeRef, setSplitPct) => {
  useEffect(() => {
    const handle = handleRef.current;
    const wrap = splitRef.current;
    if (!handle || !wrap) return;
    let active = false;

    const down = (e) => {
      e.preventDefault();
      active = true;
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
      if (iframeRef.current) iframeRef.current.style.pointerEvents = "none";
    };
    const move = (e) => {
      if (!active) return;
      const r = wrap.getBoundingClientRect();
      const pct = Math.min(
        100,
        Math.max(0, ((e.clientX - r.left) / (r.width - HANDLE_W)) * 100)
      );
      setSplitPct(pct);
      sessionStorage.setItem("splitPct",pct);
    };
    const up = () => {
      if (!active) return;
      active = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      if (iframeRef.current) iframeRef.current.style.pointerEvents = "";
    };

    handle.addEventListener("mousedown", down);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return () => {
      handle.removeEventListener("mousedown", down);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, []);
};