# 🏆 Master App Blueprint: Dark-Gold Enterprise Template

Este documento describe la arquitectura maestra para la creación de aplicaciones corporativas utilizando el ecosistema **Antigravity - React - Supabase - Vercel**.

## 🎨 Diseño Visual (Premium Dark-Gold)
*   **Fondo**: Deep Black `#0a0a0a` (`--color-bg-primary`).
*   **Acento**: Royal Gold `#FFD60A` (`--color-accent`).
*   **Tipografía**: Inter (Google Fonts) con pesos 400, 600 y 700.
*   **Componentes**: Glassmorphism suave, bordes redondeados (`12px`) y sombras brillantes.

## 🔐 Seguridad y Autenticación
*   **Plataforma**: Supabase Auth (Email/Password).
*   **Roles**: 
    *   **Admin**: Acceso total, Dashboard Admin, Tabla Maestra, Exportación CSV.
    *   **Employee**: Solo herramientas personales (History/Profile).
*   **Redirección**: El Administrador es enviado directamente a `/admin` tras el login.

## 📁 Estructura de Proyecto "Limpio"
1.  **`/src/components/layout/Layout.tsx`**: Sidebar colapsable con lógica de roles.
2.  **`/src/contexts/AuthContext.tsx`**: Manejador central de sesión y perfil.
3.  **`/scripts/db-sync.js`**: Script para aplicar migraciones SQL automáticamente.
4.  **`/supabase/migrations/`**: Carpeta para control de versiones de la BD.

## 🚀 Workflow de Despliegue (Turbo Mode)
1.  **Código**: `git add . && git commit -m "update" && git push`
2.  **DB**: `node --env-file=.env scripts/db-sync.js` (solo si hay cambios en SQL).
3.  **Vercel**: Despliegue automático al detectar el push en la rama `main`.

---
*Este plano fue extraído de AppControlHorario el 2026-02-28.*
