# Despliegue del Sitio Web INGELYV SPA

## Resumen
Sitio web de INGELYV SPA desplegado exitosamente en Web Host Chile. Se subieron todos los archivos y se corrigieron los registros DNS.

## Archivos Subidos (11 total)

| Archivo | Estado |
|---------|--------|
| `index.html`, `servicios.html`, `nosotros.html`, `contacto.html` | ✅ |
| `css/styles.css`, `js/main.js` | ✅ |
| `Logo INGELYV SPA.png`, `img/ecosistema-ingelyv.png` | ✅ |
| `Profe German Camisa Azul sin Lentes.jpg`, `Igor Labbe Sepulveda INGELYV.jpg` | ✅ |
| `qr_whatsapp_INGELYV.png` | ✅ |

## Cambios DNS Realizados

**Antes:** `www.ingelyv.cl` → CNAME → `ingelyv.odoo.com` (sitio antiguo Odoo)

**Después:**
- `ingelyv.cl` → A → `107.190.131.66` ✅
- `www.ingelyv.cl` → A → `107.190.131.66` ✅

![DNS antes - CNAME apuntando a Odoo](C:\Users\INGELYV SPA\.gemini\antigravity\brain\d7a0265f-dd0d-426b-a9e7-9058a02d03b3\dns_records_before_changes_1771571229194.png)

![DNS después - A records apuntando al servidor correcto](C:\Users\INGELYV SPA\.gemini\antigravity\brain\d7a0265f-dd0d-426b-a9e7-9058a02d03b3\dns_final_check_all_ingelyv_records_1771571724862.png)

## Verificación Visual del Nuevo Sitio

````carousel
![Homepage - Hero con paneles Impulso Empresarial e Ingeniería y Proyectos](C:\Users\INGELYV SPA\.gemini\antigravity\brain\d7a0265f-dd0d-426b-a9e7-9058a02d03b3\new_site_top_1771570627993.png)
<!-- slide -->
![Homepage - Sección Soluciones Integrales con cards de Consultoría, Ingeniería y Gestión](C:\Users\INGELYV SPA\.gemini\antigravity\brain\d7a0265f-dd0d-426b-a9e7-9058a02d03b3\new_site_bottom_1771570636074.png)
````

## Credenciales FTP Creadas

- **Usuario:** `deploy@ingelyv.cl`  
- **Servidor:** `ftp.ingelyv.cl` | **Puerto:** `21`  
- **Directorio:** `/public_html`

> [!NOTE]
> La propagación DNS de `www.ingelyv.cl` puede tardar unos minutos a horas. El dominio raíz `ingelyv.cl` ya resuelve correctamente a `107.190.131.66`.
