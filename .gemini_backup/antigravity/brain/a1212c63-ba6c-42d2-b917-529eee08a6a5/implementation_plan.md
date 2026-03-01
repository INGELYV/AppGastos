# Despliegue del Sitio Web INGELYV SPA en WebHost Chile

Reemplazar el sitio web antiguo de INGELYV alojado en WebHost Chile por el nuevo sitio que se está desarrollando localmente en `C:\Users\INGELYV SPA\Desktop\SITIO WEB INGELYV SPA`.

## Archivos del Nuevo Sitio

| Archivo | Tipo |
|---|---|
| `index.html` | Página principal |
| `servicios.html` | Página de servicios |
| `nosotros.html` | Página "Nosotros" |
| `contacto.html` | Página de contacto |
| `css/styles.css` | Estilos |
| `js/main.js` | JavaScript |
| `img/ecosistema-ingelyv.png` | Imagen |
| Imágenes raíz (`.jpg`, `.png`) | Logos, fotos de equipo, QR |

## Pasos del Despliegue

### 1. Login en WebHost Chile
- Acceder a `https://webhostchile.cl/clientes/cliente/login/`
- Ingresar con las credenciales proporcionadas

### 2. Acceder al cPanel
- Navegar dentro del panel de clientes hasta encontrar el acceso directo a **cPanel**
- Ingresar al cPanel del hosting asociado al dominio de INGELYV

### 3. Administrador de Archivos (File Manager)
- Abrir el **Administrador de archivos** desde cPanel
- Navegar a la carpeta `public_html` (o la carpeta raíz del sitio)

### 4. Respaldo del Sitio Antiguo
- Antes de eliminar los archivos antiguos, verificar si conviene mover los archivos viejos a una carpeta de respaldo como `backup_old_site/`

> [!IMPORTANT]
> Antes de eliminar archivos, confirmaré qué archivos existen y te consultaré si deseas conservar algo.

### 5. Subir Nuevos Archivos
- Subir todos los archivos HTML, CSS, JS e imágenes del nuevo sitio a `public_html`
- Mantener la estructura de carpetas (`css/`, `js/`, `img/`)

### 6. Verificación
- Acceder al dominio público de INGELYV desde el navegador
- Verificar que el nuevo sitio se carga correctamente
- Comprobar navegación entre páginas (Inicio, Servicios, Nosotros, Contacto)

## Verification Plan

### Browser Verification
- Navegar al dominio público de INGELYV tras la subida de archivos
- Verificar visualmente que la página de inicio muestra el nuevo diseño (las dos secciones: "Impulso Empresarial" e "Ingeniería y Proyectos")
- Verificar que los links de navegación funcionan (Servicios, Nosotros, Contacto)

### Manual Verification
- Te pediré que confirmes visualmente desde tu navegador que el nuevo sitio se ve correctamente en tu dominio
