# Environment & NotebookLM MCP Setup Walkthrough

The environment has been successfully prepared, and the NotebookLM MCP server is now installed and configured in Antigravity.

## Prerequisite Components

| Component | Status | Version | Path |
| :--- | :--- | :--- | :--- |
| **Git** | ✅ Installed | 2.53.0 | `...\Git\cmd\git.exe` |
| **Node.js** | ✅ Installed | 24.13.1 | `C:\Program Files\nodejs\node.exe` |
| **Python** | ✅ Installed | 3.12.10 | `...\Python312\python.exe` |
| **Google Chrome** | ✅ Verified | Official | `...\Chrome\Application\chrome.exe` |

## NotebookLM MCP Server Setup

- **Location**: `D:\Mi unidad\1. INGELYV SPA\1.4 AUT INGELYV\PROYECTOS ANTIGRAVITY\NOTEBOOKLM`
- **Virtual Environment**: Created and active with all dependencies.
- **Authentication**: `nlm login` executed; cookies are stored locally.
- **Wrapper Script**: `mcp_wrapper.py` created to handle `stderr` and encoding.
- **Antigravity Config**: `mcp_config.json` updated with absolute paths.

## How to Verify in Antigravity
1. Open your Antigravity MCP settings/servers view.
2. Click on **"Refresh Servers"** or restart Antigravity.
3. You should see the `notebooklm` server active.
4. Try running a command like `@notebooklm list notebooks` to verify connectivity.

> [!TIP]
> Errors and logs from the server are redirected to `NOTEBOOKLM\mcp_error.log` for troubleshooting without breaking the JSON-RPC communication.

