import { useEffect } from "react";
// Original React widget: preserves its decision tree, styles and contact options.
export default function Chatbot() {
  useEffect(() => {
    if (document.querySelector("script[data-trg-chat]")) return;
    window.__TRG_CHAT_ENDPOINT__ = import.meta.env.VITE_CHAT_ENDPOINT || "";
    const script = document.createElement("script");
    script.src = "/vendor/trg-chatbot.js";
    script.dataset.trgChat = "true";
    document.body.appendChild(script);
    const observer = new MutationObserver(() => {
      const host = [...document.body.children].find((e) => e.shadowRoot);
      if (!host) return;
      observer.disconnect();
      if (!window.__TRG_CHAT_ENDPOINT__) {
        host.shadowRoot.addEventListener(
          "submit",
          (event) => {
            event.preventDefault();
            event.stopImmediatePropagation();
            const form = event.target;
            if (!form.querySelector("[data-local-notice]")) {
              const notice = document.createElement("p");
              notice.dataset.localNotice = "true";
              notice.setAttribute("role", "status");
              notice.style.cssText =
                "padding:12px;border-radius:8px;background:#e5eef5;color:#003661;font:14px/1.5 sans-serif";
              notice.textContent =
                "Modo local: el envío requiere configurar VITE_CHAT_ENDPOINT. No se enviaron tus datos.";
              form.appendChild(notice);
            }
          },
          true,
        );
      }
    });
    observer.observe(document.body, { childList: true });
    return () => observer.disconnect();
  }, []);
  return null;
}
