# Expand NotebookLM MCP Server: 7 → 32 Tools

The current MCP server at `notebooklm_mcp_server.py` only exposes 7 tools. The `notebooklm-py` SDK has 8 full API modules with many more public methods. This plan adds all missing tools.

## Current 7 Tools
`notebook_list`, `notebook_create`, `notebook_delete`, `source_add_url`, `source_add_text`, `source_list`, `chat_ask`

## Proposed 32 Tools (25 new + 7 existing)

### Notebooks (7 tools, +4 new)
| # | Tool | Status |
|---|------|--------|
| 1 | `notebook_list` | ✅ exists |
| 2 | `notebook_create` | ✅ exists |
| 3 | `notebook_delete` | ✅ exists |
| 4 | `notebook_get` | 🆕 get details |
| 5 | `notebook_rename` | 🆕 rename |
| 6 | `notebook_get_summary` | 🆕 raw summary text |
| 7 | `notebook_get_description` | 🆕 AI summary + topics |

### Sources (8 tools, +5 new)
| # | Tool | Status |
|---|------|--------|
| 8 | `source_list` | ✅ exists |
| 9 | `source_add_url` | ✅ exists |
| 10 | `source_add_text` | ✅ exists |
| 11 | `source_get` | 🆕 get source details |
| 12 | `source_delete` | 🆕 delete source |
| 13 | `source_rename` | 🆕 rename source |
| 14 | `source_get_guide` | 🆕 AI summary + keywords |
| 15 | `source_get_fulltext` | 🆕 indexed text content |

### Chat (4 tools, +3 new)
| # | Tool | Status |
|---|------|--------|
| 16 | `chat_ask` | ✅ exists |
| 17 | `chat_get_history` | 🆕 conversation history |
| 18 | `chat_configure` | 🆕 persona/mode settings |
| 19 | `chat_set_mode` | 🆕 predefined modes |

### Notes (5 tools, all new)
| # | Tool | Status |
|---|------|--------|
| 20 | `note_list` | 🆕 |
| 21 | `note_create` | 🆕 |
| 22 | `note_update` | 🆕 |
| 23 | `note_delete` | 🆕 |
| 24 | `note_get` | 🆕 |

### Artifacts (4 tools, all new)
| # | Tool | Status |
|---|------|--------|
| 25 | `artifact_list` | 🆕 list all artifacts |
| 26 | `artifact_delete` | 🆕 |
| 27 | `artifact_generate_audio` | 🆕 podcast generation |
| 28 | `artifact_generate_report` | 🆕 briefing/study guide |

### Research (2 tools, all new)
| # | Tool | Status |
|---|------|--------|
| 29 | `research_start` | 🆕 web/drive research |
| 30 | `research_poll` | 🆕 poll for results |

### Settings (1 tool, new)
| # | Tool | Status |
|---|------|--------|
| 31 | `settings_get_language` | 🆕 |

### Sharing (1 tool, new)
| # | Tool | Status |
|---|------|--------|
| 32 | `sharing_get_status` | 🆕 |

---

## Proposed Changes

### MCP Server Script

#### [MODIFY] [notebooklm_mcp_server.py](file:///C:/Users/INGELYV%20SPA/.gemini/antigravity/scratch/notebooklm_mcp_server.py)

Rewrite the file to add all 32 tool definitions. Each tool wraps the corresponding SDK method with proper parameter handling and JSON serialization. The structure remains the same (FastMCP + async client singleton), just with 25 additional `@mcp.tool()` functions.

> [!NOTE]
> Some advanced SDK features like file uploads (`add_file`), downloads (`download_audio`, etc.), and export to Google Docs are **intentionally excluded** since they involve local file system paths that don't translate well to MCP tool calls. These can be added later if needed.

## Verification Plan

### Manual Verification
1. Restart the MCP server (Antigravity will do this automatically when the config is reloaded)
2. Run `notebook_list` to confirm the server connects
3. The tool count in Antigravity should show **32 tools** for the NotebookLM MCP server
