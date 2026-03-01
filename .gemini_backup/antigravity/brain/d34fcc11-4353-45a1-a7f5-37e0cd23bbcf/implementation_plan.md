# NotebookLM MCP Server Installation Plan (Updated)

## Proposed Changes

### [NOTEBOOKLM Component]

#### [NEW] mcp_wrapper.py (file:///d:/Mi%20unidad/1.%20INGELYV%20SPA/1.4%20AUT%20INGELYV/PROYECTOS%20ANTIGRAVITY/NOTEBOOKLM/mcp_wrapper.py)
A wrapper script to:
1.  Set environment variables (`PYTHONIOENCODING=utf-8`).
2.  Redirect `stderr` to a log file to avoid corrupting `stdout` (JSON-RPC).
3.  Launch the `notebooklm-mcp` server.

```python
import sys
import subprocess
import os
from pathlib import Path

def main():
    # Set encoding for the subprocess
    env = os.environ.copy()
    env["PYTHONIOENCODING"] = "utf-8"
    
    # Path to the log file in the local directory
    log_path = Path(__file__).parent / "mcp_error.log"
    
    # Path to the venv python and mcp server
    venv_python = Path(__file__).parent / ".venv" / "Scripts" / "python.exe"
    
    # Execute the MCP server
    with open(log_path, "a", encoding="utf-8") as log_file:
        try:
            # We use use -m notebooklm_tools.mcp.server or the script entry point
            # Based on pyproject.toml: notebooklm-mcp = "notebooklm_tools.mcp.server:main"
            process = subprocess.Popen(
                [str(venv_python), "-m", "notebooklm_tools.mcp.server"],
                stdin=sys.stdin,
                stdout=sys.stdout,
                stderr=log_file,
                env=env,
                bufsize=0,
                universal_newlines=False
            )
            process.wait()
        except Exception as e:
            log_file.write(f"Wrapper Error: {str(e)}\n")
            sys.exit(1)

if __name__ == "__main__":
    main()
```

### [System Configuration]

#### [MODIFY] mcp_config.json (file:///c:/Users/INGELYV%20SPA/.gemini/antigravity/mcp_config.json)
Configure the server to use the wrapper.

## Verification Plan

### Manual Verification
- **Server Status**: Refresh servers in Antigravity and check `mcp_error.log` for any startup issues.
