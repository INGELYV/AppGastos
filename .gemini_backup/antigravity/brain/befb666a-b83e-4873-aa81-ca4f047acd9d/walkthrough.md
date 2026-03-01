# NotebookLM MCP Server — Walkthrough

## What Was Done

### 1. Packages Installed
- **`notebooklm-mcp`** v2.0.11 — Selenium-based MCP server (original request)
- **`notebooklm-py`** v0.3.2 — HTTP/RPC-based client (the actual API layer)
- **Playwright** + Chromium — for browser-based Google login

### 2. Patches: Already Applied ✅
Both patches from the request were **already present** in `notebooklm-py` v0.3.2:

| Patch | File | Status |
|-------|------|--------|
| Triple bracket `[[[rpc_id, params_json, None, "generic"]]]` | [encoder.py](file:///C:/Users/INGELYV%20SPA/AppData/Local/Programs/Python/Python312/Lib/site-packages/notebooklm/rpc/encoder.py) | ✅ Applied |
| Auth regex `SNlM0e` / `FdrFJe` | [auth.py](file:///C:/Users/INGELYV%20SPA/AppData/Local/Programs/Python/Python312/Lib/site-packages/notebooklm/auth.py) | ✅ Applied |

> [!NOTE]
> `notebooklm-mcp` v2.0.11 is Selenium-based and has no `api_client.py` or RPC calls. The RPC layer lives in the separate `notebooklm-py` package.

### 3. Authentication
- Ran `notebooklm-py login` → opened Chromium for Google login
- Auth saved to `C:\Users\INGELYV SPA\.notebooklm\storage_state.json`

### 4. Custom MCP Server
Created [notebooklm_mcp_server.py](file:///C:/Users/INGELYV%20SPA/.gemini/antigravity/scratch/notebooklm_mcp_server.py) wrapping `notebooklm-py` via FastMCP with tools:
`notebook_list`, `notebook_create`, `notebook_delete`, `source_add_url`, `source_add_text`, `source_list`, `chat_ask`

Registered in [mcp_config.json](file:///C:/Users/INGELYV%20SPA/.gemini/antigravity/mcp_config.json).

## Verification Result ✅

`notebook_list` returned **5 notebooks** — no HTTP 400, no RPC Error 16:

```
Mastering Antigravity IDE and NotebookLM Agent Skills
Reducir Impuestos
Guía Integral para la Formalización de Empresas en Chile
Fondos Concursables
Servicios de Administración de Empresas
```
