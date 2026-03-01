# NotebookLM MCP Server: Install, Patch & Verify

## 1. Installation & Authentication
- [x] Install `notebooklm-mcp` via pip
- [x] Run `notebooklm-mcp-auth` and complete browser login

## 2. Apply Critical Hotfix to `api_client.py`
- [x] Locate `api_client.py` in `site-packages`
- [x] Patch RPC call structure: triple bracket `[[[rpc_id, params_json, None, "generic"]]]`
- [x] Patch build label regex: `cfb2h` key in `_refresh_auth_tokens`

## 3. Register & Verify
- [x] Register MCP server in Antigravity `mcp_config.json`
- [x] Test `notebook_list` tool to confirm no 400/RPC Error 16
