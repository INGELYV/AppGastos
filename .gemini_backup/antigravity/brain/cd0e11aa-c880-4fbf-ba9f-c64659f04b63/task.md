# Desplegar y Validar NotebookLM MCP Server

## Checklist

- [x] **Auditoría Inicial** — Win11, PowerShell 5.1, no Python/uv activo
- [x] **Deployment** — Instalar `notebooklm-mcp-server` con `uv`, verificar versión
- [x] **Configuración de Antigravity** — Localizar/respaldar JSON, inyectar servidor MCP
- [x] **Handshake de Autenticación** — Ejecutar `notebooklm-mcp-auth`, asistir login
- [/] **Verificación de Estado** — Confirmar estado "Connected" en UI
- [/] **Auditoría de Herramientas** — Listar funciones, verificar ≥32 herramientas, identificar función de crear notebooks
- [/] **Smoke Test** — Listar notebooks actuales del usuario
