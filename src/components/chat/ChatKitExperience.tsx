import { useState } from "react";
import { ChatKit, useChatKit } from "@openai/chatkit-react";
import {
  CHATKIT_API_DOMAIN_KEY,
  CHATKIT_API_URL,
} from "../../lib/chatkitConfig";

export function ChatKitExperience() {
  const [isReady, setIsReady] = useState(false);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);

  const chatkit = useChatKit({
    api: {
      url: CHATKIT_API_URL,
      domainKey: CHATKIT_API_DOMAIN_KEY,
    },
    composer: {
      attachments: { enabled: false },
    },
    onReady: () => {
      setIsReady(true);
      setRuntimeError(null);
    },
    onError: (event) => {
      setRuntimeError(event.error.message);
    },
  });

  return (
    <div className="page-grid">
      <section className="card">
        <p className="eyebrow">Consultas operativas</p>
        <h2>Chat asistido por IA</h2>
        <p className="card-helper">
          ChatKit funciona aqui como interfaz conversacional sobre el endpoint
          backend `POST /chatkit`.
        </p>
      </section>

      <section className="chatkit-panel">
        <div className="chatkit-badge">ChatKit activo</div>
        {!isReady && !runtimeError ? (
          <div className="chatkit-state">
            Inicializando la interfaz conversacional...
          </div>
        ) : null}
        {runtimeError ? (
          <div className="chatkit-state chatkit-state-error">
            {runtimeError}
          </div>
        ) : null}
        <ChatKit control={chatkit.control} className="chatkit-host" />
      </section>
    </div>
  );
}
