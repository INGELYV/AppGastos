# AppGastos: Walkthrough

¡El ecosistema inicial de **AppGastos** ha sido construido exitosamente! Siguiendo el **Master Blueprint: Dark-Gold Enterprise Template**, se ha implementado la arquitectura técnica principal, la base de datos y la interfaz de usuario moderna.

## Phase 4: Filtros y Vistas Temporales Avanzadas

**Changes Made**
*   **Built the `useDateFilter` Hook**: Extracted the complex date logic out of the UI. This hook now governs state relating to whether the user is viewing a "Day", "Week", "Month", or "Year", and calculates accurate start and end boundaries (using Date objects at exactly `00:00:00.000` to `23:59:59.999`) relative to those selected periods.
*   **Created the `DateNavigator` Component**: Developed a sleek React calendar controller that interfaces with `useDateFilter`. It displays forward/backward arrows, a "Hoy" button, and a visual display of the current range (e.g. "Febrero 2026" or "1 al 7 de Feb").
*   **Admin Dashboard Updates**: 
    1. Entirely replaced the old '7 days / 30 days / all' generic inputs with the new `<DateNavigator />` in both `AdminOverview` and `AdminDashboard`.
    2. Modded all `useMemo` filtering to enforce strict boundaries using `startDate` and `endDate` from the hook.
    3. Revamped the Timeline logic inside `AdminOverview` to scale dynamically. In "Year" mode, it shows 12 summarized columns (one per month). In "Month", it shows days (up to 31 cols). In "Week", it shows 7 days. In "Day", it charts activity across hours.

**What Was Tested**
*   Validated the typescript compiler via `tsc -b`.
*   Successfully ran the global production build `npm run build` with zero missing variables or JSX syntax panics.

**Validation Results**
*   Build: Successful. Code completely satisfies type safety criteria. Component logic stands isolated. The dashboard is prepared to filter the mock (and the eventual Supabase) rows precisely based on the advanced timeline state.

### 1. Inicialización y Diseño (Dark-Gold)
Se ha inicializado un proyecto Vite + React + TypeScript en `c:/Proyectos/AppGastos`.
- Se configuró **TailwindCSS v4** y se establecieron las variables nativas Dark-Gold en `index.css` (Background: `#0a0a0a`, Acento: `#FFD60A`).
- Se creó una estructura base limpia y responsiva con efecto Glassmorphism (`.glass`).

### 2. Base de Datos
Se crearon archivos SQL listos para la sincronización con **Supabase**:
- [`001_initial_schema.sql`](file:///c:/Proyectos/AppGastos/supabase/migrations/001_initial_schema.sql): Contiene las definiciones de tabla para `users` y `expenses`, incluyendo triggers de autenticación y **Row Level Security (RLS)** para seguridad (aislando datos de empleados y dándole acceso total al Admin).
- Un script básico de automatización de migración fue agregado en [`db-sync.js`](file:///c:/Proyectos/AppGastos/scripts/db-sync.js).

### 3. Core Architecture & Rutas Protegidas
- **[`AuthContext`](file:///c:/Proyectos/AppGastos/src/contexts/AuthContext.tsx)** interactúa directamente con Supabase Auth para validar sesiones y cargar perfiles.
- **[`Layout` Component](file:///c:/Proyectos/AppGastos/src/components/layout/Layout.tsx)** implementa una barra lateral (Sidebar) responsiva que solo muestra los menús apropiados según el rol (`admin` o `employee`).
- El enrutador redirige por defecto a los Administradores a `/admin` y a los Empleados a `/`.

### 4. Dashboards (Vistas)
1. **[`Login`](file:///c:/Proyectos/AppGastos/src/pages/Login.tsx)**: Pantalla de autenticación Dark-Gold con email y contraseña.
2. **[`EmployeeDashboard`](file:///c:/Proyectos/AppGastos/src/pages/EmployeeDashboard.tsx)**: Vista para ingresar un "Nuevo Gasto", con formulario en línea validado, selectores de categorías y listado histórico.
3. **[`AdminDashboard`](file:///c:/Proyectos/AppGastos/src/pages/AdminDashboard.tsx)**: Vista maestra con acceso a *todos* los gastos de la empresa, estadísticas resumidas básicas y un botón funcional de **Exportar a CSV**.

### 5. Despliegue
Se configuró el archivo `vercel.json` listo para el despliegue automático en Vercel resolviendo enrutamiento SPA.
El proyecto fue compilado localmente (`npm run build`) verificando **0 errores de sintaxis o tipo**.

---

## Verificación (Siguientes Pasos)

Para ver tu aplicación corriendo:

1. **Configura Supabase (`.env`)**
   Asegúrate de crear un archivo `.env` en la raíz de `c:/Proyectos/AppGastos` con tus credenciales:
   ```env
   VITE_SUPABASE_URL=tu_url_aqui
   VITE_SUPABASE_ANON_KEY=tu_clave_anonima_aqui
   SUPABASE_SERVICE_ROLE_KEY=tu_clave_de_servicio_opcional_para_scripts
   ```

2. **Ejecuta el esquema SQL**
   Copia y pega el contenido de `supabase/migrations/001_initial_schema.sql` en el SQL Editor de tu proyecto en el Dashboard de Supabase.

3. **Inicia el entorno local**
   Abre una terminal en `c:/Proyectos/AppGastos` y ejecuta:
   ```bash
   npm run dev
   ```

4. **Regístrate o crea usuarios en la consola de Supabase**
   Crea un usuario normal y otro con rol `admin` modificado manualmente en la tabla `users` para probar las diferencias de visualización.
