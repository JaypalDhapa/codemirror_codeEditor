import { useEffect } from "react";
import { EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { saveCode } from "../utils/storage";
import { getExtensions } from "../utils/getExtensions";

export const useCodeMirror = (editorRef, viewRef, docsRef, langRef, lang, theme, setPendingChanges) => {
  useEffect(() => {
    if (viewRef.current) {
      docsRef.current[langRef.current] = viewRef.current.state.doc.toString();
      saveCode(docsRef.current);
      viewRef.current.destroy();
      viewRef.current = null;
    }
    langRef.current = lang;

    viewRef.current = new EditorView({
      parent: editorRef.current,
      state: EditorState.create({
        doc: docsRef.current[lang] ?? "",
        extensions: [
          ...getExtensions(lang, theme),
          EditorView.updateListener.of((u) => {
            if (!u.docChanged) return;
            docsRef.current[langRef.current] = u.state.doc.toString();
            saveCode(docsRef.current);
            setPendingChanges(true);
          }),
        ],
      }),
    });

    sessionStorage.setItem("lang",lang);
    return () => {
      if (viewRef.current) {
        docsRef.current[langRef.current] = viewRef.current.state.doc.toString();
        saveCode(docsRef.current);
        viewRef.current.destroy();
        viewRef.current = null;
      }
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);
};