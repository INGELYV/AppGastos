# AppGastos: Implementation Plan

Basado en el **Master App Blueprint: Dark-Gold Enterprise Template**, propongo la siguiente arquitectura e implementación inicial para el gestor de gastos corporativos (AppGastos).

## User Review Required

> [!IMPORTANT]
> **Estructura de Gastos (Expenses)**: He considerado la siguiente estructura básica. Por favor, confirma si necesitas campos adicionales:
> - `amount` (Monto)
> - `description` (Descripción detallada)
> - `category` (Categoría: Comidas, Transporte, Alojamiento, etc.)
> - `date` (Fecha del gasto)
> - `receipt_url` (Opcional, si queremos subir fotos/PDFs de boletas)

> [!NOTE]
> **Inicialización**: El blueprint sugiere React. Utilizaremos Vite + React + TypeScript en la carpeta `c:/Proyectos/AppGastos`. Configurar TailwindCSS es opcional pero recomendado para el componente visual, aunque el Blueprint menciona variables CSS nativas. Asumimos el uso de TailwindCSS + Variables CSS para los colores Dark-Gold.

## Proposed Changes

### 1. Inicialización y Configuración
Generaremos la estructura del proyecto en `c:/Proyectos/AppGastos`.
#### [NEW] [Vite App Configuration](file:///c:/Proyectos/AppGastos/package.json)
- Configuración de React + TS + TailwindCSS.
#### [NEW] [index.css](file:///c:/Proyectos/AppGastos/src/index.css)
- Implementación de las variables del Blueprint: `--color-bg-primary: #0a0a0a`, `--color-accent: #FFD60A`.

### 2. Base de Datos (Supabase Migrations)
#### [NEW] [001_initial_schema.sql](file:///c:/Proyectos/AppGastos/supabase/migrations/001_initial_schema.sql)
- Tabla `users` con roles (`admin`, `employee`).
- Tabla `expenses`.
- Configuración de RLS (Row Level Security).
#### [NEW] [db-sync.js](file:///c:/Proyectos/AppGastos/scripts/db-sync.js)
- Script para sincronizar las migraciones.

### 3. Core Architecture
#### [NEW] [AuthContext.tsx](file:///c:/Proyectos/AppGastos/src/contexts/AuthContext.tsx)
- Proveedor de autenticación y rol de usuario con Supabase Auth.
#### [NEW] [Layout.tsx](file:///c:/Proyectos/AppGastos/src/components/layout/Layout.tsx)
- Layout con Sidebar y Dark-Gold theme.
#### [NEW] [App router](file:///c:/Proyectos/AppGastos/src/App.tsx)
- Configuración de rutas (`/login`, `/`, `/admin`).

### 4. Vistas Principales (Dashboards)
#### [NEW] [Employee Dashboard](file:///c:/Proyectos/AppGastos/src/pages/EmployeeDashboard.tsx)
- Formulario de ingreso de gastos y vista "My History".
#### [NEW] [Admin Dashboard](file:///c:/Proyectos/AppGastos/src/pages/AdminDashboard.tsx)
- Vista Master (Todos los gastos) + Exportación CSV.

## Verification Plan

### Automated Tests
- Run `npm run build` and `npm run dev` to ensure no TypeScript or build errors exist.
- Verify that `Layout.tsx`, `AdminOverview.tsx`, and `AdminDashboard.tsx` render correctly.

### Manual Verification
1.  **Date Navigation:** Verify that the "Anterior" and "Siguiente" buttons correctly change the displayed dates according to the selected view mode (Day, Week, Month, Year).
2.  **Timeline Granularity:** Formulate test cases where switching from "Mes" to "Día" forces the timeline to display grouping by hour instead of grouping by day.
3.  **Data Filtering:** Confirm that moving between months (e.g., from February to January) correctly updates the Master Table and KPIs to only reflect data from January.
4.  **Default View:** Ensure the application boots up displaying the "Mes actual" view by default.

---
### Phase 4: Filtros y Navegación Temporal (Actual)

# Objetivo
Transformar la experiencia de usuario del Administrador añadiendo un selector de vistas ("Día", "Semana", "Mes", "Año") y una navegación estilo calendario interactivo ("Anterior", "Siguiente", "Hoy") en la parte superior del Dashboard y la Tabla Maestra. La idea es que todo (KPIs, Gráficos y Tabla) responda contextualmente al rango de tiempo elegido en esa navegación, además de ajustar sus agrupaciones (ej. Si se ve un Año, la línea de tiempo agrupa por meses; si se ve una Semana, la línea por días).

## Cambios Propuestos

### Componente de Filtro de Fecha Reutilizable (`src/components/common/DateFilter.tsx`)
Dado que el requerimiento pide la misma funcionalidad en `AdminOverview` y `AdminDashboard`, lo mejor será extraer la lógica en un componente o hook para evitar duplicar todo.

#### [NEW] `src/hooks/useDateFilter.ts`
Crearemos un custom hook que manejará el estado de la vista (`viewMode`: 'day' | 'week' | 'month' | 'year') y la "fecha pivote" (`currentDate`). Este hook retornará el rango de fechas de inicio y fin (`startDate`, `endDate`), así como funciones para navegar (`next`, `prev`, `today`, `setViewMode`).

#### [NEW] `src/components/common/DateNavigator.tsx`
Un nuevo componente visual que recibirá las props de `useDateFilter`. Mostrará un text box con el "periodo actual" (ej. "Febrero 2026", "28 Feb 2026" o "Semana 9, 2026") acompañado de flechas de navegación `<` y `>` y una botonera para elegir la vista.

### Actualización de Páginas de Administrador

#### [MODIFY] `src/pages/AdminOverview.tsx`
- Reemplazar el viejo `select` de `dateRange` de 7-30 días por el nuevo componente `<DateNavigator />`.
- Actualizar la función de `useMemo` de `filteredExpenses` para utilizar el `startDate` y `endDate` exactos proveídos por `useDateFilter`.
- Reconstruir la lógica de la Línea de Tiempo:
  - Si `viewMode === 'year'`, agrupar por mes (`Jan`, `Feb`, `Mar`...).
  - Si `viewMode === 'month'`, agrupar por día (1 al 30/31).
  - Si `viewMode === 'week'`, agrupar por los 7 días (lun-dom).
  - Si `viewMode === 'day'`, agrupar por hora del día (00:00 a 23:59).

#### [MODIFY] `src/pages/AdminDashboard.tsx` (Tabla Maestra)
- Igual que en el overview, insertar el componente `<DateNavigator />` reemplazando los filtros fijos.
- Vincular la función de filtrado para que la tabla escuche los cambios de fecha. De este modo, el admin puede avanzar al mes anterior auditando velozmente.

## Plan de Verificación

### Verificación Manual
1.  **Comprobación de Modos:** Al cambiar entre Día, Semana, Mes y Año, revisar que la etiqueta de tiempo ("Febrero 2026" vs "28 de Febrero") sea correcta.
2.  **Comprobación de KPIs y Gráficos:** Seleccionar una fecha específica (ej. un día específico donde estemos seguros que insertamos datos en el MockData). Verificar que tanto la tabla como los montos arriba reflejen estrictamente la suma de ese subperiodo.
3.  **Comprobación de la Línea de Tiempo (Eje X):** Si estoy en Vista Anual, confirmar que veo 12 barras correspondientes a meses. Si estoy en vista Día, confirmar que veo barras correspondientes a intervalos de horas.
4.  **Auditoría y Desplazamiento Fluido:** Pararme en la "Tabla Maestra" de "Día". Apretar `<` repetidas veces y verificar en logs o visualmente que la tabla se redibuja rápido entregando los gastos del día anterior hasta encontrar el inicio real de las transacciones.es Deep Black y Royal Gold.
- Creación de un gasto como Employee.
- Visualización de toda la tabla como Admin.
- Exportación a CSV.
