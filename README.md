Frontend manual startup

Requirements:
- Node.js and npm available locally
- backend running on `http://127.0.0.1:8000`
- run `npm install` after pulling ChatKit changes

Run the frontend:
1. Open a terminal
2. Go to the frontend folder:
`cd C:\projects\agentic\ai-operations-copilot\ai-operations-copilot\frontend`
3. Start Vite with explicit IPv4 host:
`npm run dev -- --host=127.0.0.1 --port=5173`

Frontend URL:
`http://127.0.0.1:5173/`

Main frontend routes:
- `/` Dashboard
- `/chat` Chat operativo
- `/alerts` Alertas
- `/resources` Recursos
- `/indicators` Indicadores

Backend endpoints used by the frontend:
- `GET http://127.0.0.1:8000/operational-summary`
- `GET http://127.0.0.1:8000/alerts/open`
- `GET http://127.0.0.1:8000/resources`
- `GET http://127.0.0.1:8000/indicators`
- `POST http://127.0.0.1:8000/chat`
- `POST http://127.0.0.1:8000/chatkit`

Current frontend/backend flow:
- Dashboard reads operational summary from backend
- Alertas reads open alerts from backend
- Recursos reads monitored resources from backend
- Indicadores reads simple metrics and session cost from backend
- `/chat` uses official OpenAI ChatKit React bindings
- ChatKit sends conversation requests to backend endpoint `/chatkit`
- `/chatkit` reuses the same backend `run_chat_query()` resolution flow
- legacy chat is available only if `VITE_CHAT_UI_MODE=legacy`
- backend resolves simple deterministic questions without model
- backend uses the model only for interpretation and recommendation queries

Rollback to the legacy chat UI:
1. Create `frontend/.env.local`
2. Add:
`VITE_CHAT_UI_MODE=legacy`
3. Restart Vite

Optional ChatKit settings:
- `VITE_CHATKIT_API_URL=http://127.0.0.1:8000/chatkit`
- `VITE_CHATKIT_API_DOMAIN_KEY=domain_pk_localhost_dev`

Chat response shown in the UI:
```json
{
  "answer": "Hay 10 alertas abiertas y el operador debe priorizar Mixer Truck 04 y Silo 02.",
  "used_model": true,
  "model": "gpt-4.1-mini-2025-04-14",
  "usage": {
    "input_tokens": 300,
    "output_tokens": 90,
    "total_tokens": 390,
    "estimated_cost_usd": 0.0001
  },
  "source": "backend_tools"
}
```

Backend must be running in another terminal:
1. Open another terminal
2. Go to the backend folder:
`cd C:\projects\agentic\ai-operations-copilot\ai-operations-copilot\backend`
3. Activate the virtual environment:
`.\.venv\Scripts\Activate.ps1`
4. Start FastAPI:
`python -m uvicorn main:app --host 127.0.0.1 --port 8000`
