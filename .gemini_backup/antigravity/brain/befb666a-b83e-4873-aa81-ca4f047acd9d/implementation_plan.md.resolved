# NotebookLM MCP Server: Install, Patch & Verify

Install the `notebooklm-mcp` package, apply hotfixes to its internal API client to match Google's updated RPC format, register the server, and verify connectivity.

## Proposed Changes

### Step 1 — Install & Authenticate

1. `pip install notebooklm-mcp`
2. `notebooklm-mcp-auth` → complete Google login in the browser that opens

---

### Step 2 — Hotfix `api_client.py`

> [!IMPORTANT]
> The installed `api_client.py` needs two surgical edits because Google's internal NotebookLM API has changed.

#### [MODIFY] api_client.py (in site-packages)

After installation, locate the file:

```powershell
python -c "import notebooklm_mcp; import os; print(os.path.join(os.path.dirname(notebooklm_mcp.__file__), 'api_client.py'))"
```

**Patch A — RPC call triple-bracket + `"generic"` tag:**  
All RPC calls must use triple-nested arrays with `"generic"` as the 4th element:

```diff
-  f_req = json.dumps([[rpc_id, params_json, None, "1"]])
+  f_req = json.dumps([[[rpc_id, params_json, None, "generic"]]])
```

This change applies to every place `f_req` or `rpc_call` constructs the batch array.

**Patch B — Build label regex (`cfb2h`):**  
In the `_refresh_auth_tokens` method, update the regex to search for the new key:

```diff
-  r'"[a-zA-Z0-9]+"'   # old key pattern
+  r'"cfb2h"'           # current key
```

*(Exact old pattern will be determined from the installed source.)*

---

### Step 3 — Register Server in Antigravity

#### [MODIFY] [mcp_config.json](file:///C:/Users/INGELYV%20SPA/.gemini/antigravity/mcp_config.json)

Add the `notebooklm` entry under `mcpServers`:

```json
{
  "mcpServers": {
    "notebooklm": {
      "command": "notebooklm-mcp",
      "args": []
    }
  }
}
```

---

## Verification Plan

### Automated Test
1. After patching, run `notebooklm-mcp` (or `python -m notebooklm_mcp`) to confirm the server starts without import errors.
2. Use the Antigravity MCP integration to call `notebook_list` — expect a successful JSON response listing notebooks (no HTTP 400 or RPC Error 16).

### Manual Verification
1. After completing all steps, the user should see their existing NotebookLM notebooks listed (e.g. "Guía Integral para la Formalización de Empresas en Chile", etc.).
2. If errors persist, inspect the full traceback and compare the RPC payload format against the patched code.
