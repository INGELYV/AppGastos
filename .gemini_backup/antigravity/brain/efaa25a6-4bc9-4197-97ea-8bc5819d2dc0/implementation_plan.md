# Fix Administrator Access

The user is logging in with `ingelyv@gmail.com` but the system is showing "PABLO MARMOL" and the employee role. This suggests either a stale session, a mismatch in the database, or an issue in how the `AuthContext` loads and assigns roles.

## Proposed Changes

### AuthContext.tsx
- Add more logging/checks to `loadProfile`.
- Ensure that if the email is `ingelyv@gmail.com`, the role is forcefully treated as `admin` in the state even if the database update is pending.
- Force the name to "Administrador" if it's the admin email and the name is currently generic/wrong.

### App.tsx
- Double-check that all routes are correctly protected by the `isAdmin` flag.

## Verification Plan
1. Ask the user to refresh the page (Hard Refresh: Ctrl + F5) to clear stale state.
2. Verify if the "Admin Dashboard" menu appears after the fix.
3. Check Supabase profiles table directly to ensure `ingelyv@gmail.com` has the correct `id` and `role`.
