"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { messageFor, type Selection } from "../lib/data";

type PreviewContextValue = { selection: Selection | null; choose: (selection: Selection) => void; open: () => void };
const PreviewContext = createContext<PreviewContextValue | null>(null);

export function PreviewProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<Selection | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const choose = useCallback((next: Selection) => { setSelection(next); dialogRef.current?.showModal(); }, []);
  const open = useCallback(() => dialogRef.current?.showModal(), []);
  return <PreviewContext.Provider value={{ selection, choose, open }}>
    {children}
    <dialog ref={dialogRef} className="preview" aria-labelledby="preview-title" onCancel={(event) => { event.preventDefault(); dialogRef.current?.close(); }}>
      <PreviewDialog selection={selection} close={() => dialogRef.current?.close()} />
    </dialog>
  </PreviewContext.Provider>;
}

function PreviewDialog({ selection, close }: { selection: Selection | null; close: () => void }) {
  const [copied, setCopied] = useState(false);
  const message = messageFor(selection);
  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = message;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return <div className="preview-inner">
     <div className="preview-head"><div><p className="eyebrow">MENSAGEM PARA REVISAR</p><h2 id="preview-title">Sua mensagem, no contexto.</h2></div><button className="close" autoFocus onClick={close} aria-label="Fechar prévia">×</button></div>
     <p className="preview-copy">{message}</p>
      <p>Você pode editar o texto antes de copiar.</p>
    <div className="preview-actions"><button className="button" onClick={copy}>Copiar mensagem</button><button className="button outline" onClick={close}>Continuar explorando</button></div>
    {copied && <p className="copied" role="status">Mensagem copiada.</p>}
  </div>;
}

export function usePreview(): PreviewContextValue {
  const context = useContext(PreviewContext);
  if (!context) throw new Error("usePreview deve ser usado dentro de PreviewProvider");
  return context;
}
