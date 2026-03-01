# NotebookLM MCP Removal Plan

El objetivo de este plan es eliminar de forma segura todos los componentes, scripts y datos almacenados en caché relacionados con el servidor NotebookLM MCP, para dejar el sistema limpio.

## User Review Required

> [!WARNING]
> Esto eliminará la carpeta `PROYECTOS ANTIGRAVITY\NOTEBOOKLM` que contiene los scripts en Python que creaste para probar la conexión (`extract_cookies.py`, `save_mcp_config.py`, etc). 
> ¿Estás de acuerdo con eliminar estos scripts también o prefieres conservarlos?

## Proposed Changes

### Configuration
La conexión del servidor MCP ya ha sido eliminada de forma exitosa de `C:\Users\INGELYV SPA\.gemini\antigravity\mcp_config.json`.

### MCP Server Package
- Ejecutar `uv tool uninstall notebooklm-mcp-server` para eliminar el paquete global de Python instalado a través de `uv`.

### Directorios y Scripts a Eliminar

#### [DELETE] Directorio `C:\Users\INGELYV SPA\.notebooklm-mcp`
Este directorio contiene las cookies extraídas, los perfiles de Chrome utilizados para la extracción y el archivo `auth.json`.

#### [DELETE] Directorio `d:\Mi unidad\1. INGELYV SPA\1.4 AUT INGELYV\PROYECTOS ANTIGRAVITY\NOTEBOOKLM`
Este directorio contiene todos los scripts en Python (`extract_cookies.py`, `save_mcp_config.py`, etc.) y los textos de salida relacionados con las pruebas de NotebookLM.

## Verification Plan

### Automated Tests
- Ejecutar `Test-Path` en PowerShell para los directorios eliminados, para asegurar que ya no existen.
- Ejecutar `uv tool list` para verificar que `notebooklm-mcp-server` ya no se encuentra instalado en el sistema.
