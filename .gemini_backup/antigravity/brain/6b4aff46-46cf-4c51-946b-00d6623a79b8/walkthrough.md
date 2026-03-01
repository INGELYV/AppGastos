# NotebookLM MCP Server Expanded: 7 → 32 Tools ✅

## What changed

Rewrote [notebooklm_mcp_server.py](file:///C:/Users/INGELYV%20SPA/.gemini/antigravity/scratch/notebooklm_mcp_server.py) to expose **all 32 tools** from the `notebooklm-py` SDK:

| Module | Tools | Count |
|--------|-------|-------|
| **Notebooks** | `list`, `create`, `delete`, `get`, `rename`, `get_summary`, `get_description` | 7 |
| **Sources** | `list`, `add_url`, `add_text`, `get`, `delete`, `rename`, `get_guide`, `get_fulltext` | 8 |
| **Chat** | `ask`, `get_history`, `configure`, `set_mode` | 4 |
| **Notes** | `list`, `get`, `create`, `update`, `delete` | 5 |
| **Artifacts** | `list`, `delete`, `generate_audio`, `generate_report` | 4 |
| **Research** | `start`, `poll` | 2 |
| **Settings** | `get_language` | 1 |
| **Sharing** | `get_status` | 1 |
| | **Total** | **32** |

## Verification
- ✅ Syntax validated (`ast.parse`)
- ✅ Tool count confirmed: **32**

## Next step
Reinicia/recarga el servidor MCP para que los cambios surtan efecto. Antigravity debería detectar los 32 tools automáticamente.
