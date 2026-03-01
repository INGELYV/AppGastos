# Administrator Master Data View Implementation

Create a dedicated "Master Table" for the administrator to view all time entries, filter them by user or date, and export them to CSV.

## User Review Required

> [!NOTE]
> I will add a new "Tabla Maestra" link to the admin navigation menu. This will occupy a dedicated page for data heavy operations.

## Proposed Changes

### Data Layer

#### [NEW] [useAdminTable.ts](file:///c:/Proyectos/AppControlHorario/src/hooks/useAdminTable.ts)
A new hook that fetches historical `time_entries` and `profiles`. Supports:
- Date range filtering (Start/End).
- Search/Filter by employee name.
- Pagination (if necessary, starting with full fetch for simplicity).

### UI Layer

#### [NEW] [AdminTable.tsx](file:///c:/Proyectos/AppControlHorario/src/pages/AdminTable.tsx)
The actual page containing:
- Filter header (Dates, User Selector).
- Data Table with columns: Date, Employee, Clock In, Clock Out, Total Hours, Notes, Phone, Status.
- **Export CSV** button using standard JS blob download.

#### [MODIFY] [Layout.tsx](file:///c:/Proyectos/AppControlHorario/src/components/layout/Layout.tsx)
Add "Tabla Maestra" link to the sidebar/navigation, visible only for admins.

#### [MODIFY] [App.tsx](file:///c:/Proyectos/AppControlHorario/src/App.tsx)
Register the brand new `/admin/table` route.

## Verification Plan

### Automated Tests
- No automated UI tests. I will perform manual verification of the data flow.

### Manual Verification
1. Access `/admin/table` as an administrator.
2. Select a date range.
3. Verify that entries for all employees are displayed.
4. Filter by a specific employee.
5. Click "Exportar CSV" and verify the file contains the correct columns (including the new Phone field).
6. Verify persistence of original data while navigating.
