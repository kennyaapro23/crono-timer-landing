# CronoTimer — Landing page

Landing oficial de **CronoTimer 2.1.9**, el sistema de gestión para LAN centers y cibercafés.
Es un sitio estático (HTML + CSS + JavaScript, sin build) listo para publicar gratis en **GitHub Pages**.

---

## 1. Vista previa local

Podés abrir `index.html` directamente con doble clic. También podés probar las descargas con un servidor local.

```bash
# Desde esta carpeta
npx serve .
# o con Python
python -m http.server 8200
```

Luego abrí `http://localhost:8200`.

---

## 2. Demo interactiva

La sección **Demo** de la página reproduce el frontend de CronoTimer con capturas reales del servidor y del cliente. Se puede cambiar entre módulos, pero funciona en modo solo lectura y no modifica ninguna instalación ni base de datos.

---

## 3. Publicar en GitHub Pages

El flujo de `.github/workflows/static.yml` publica la página al subir cambios a `main`. Las descargas públicas se sirven desde el release indicado en `js/config.js`.

El archivo `.nojekyll` ya está incluido para que GitHub Pages no procese el sitio con Jekyll.

---

## 4. Configurar la página

Todo lo comercial se edita en **`js/config.js`**:

```js
window.SITE_CONFIG = {
  version: '2.1.9',
  whatsapp: '51924589730',
  whatsappDisplay: '+51 924 589 730',
  email: 'kennyaquinoamachi@gmail.com',

  github: {
    owner: 'kennyaapro23',
    repo: 'crono-timer-landing',
    releaseTag: 'V2.1.9'
  },

  pricing: {
    annualPerPc: null,      // null = muestra "A consultar"
    perpetualPerPc: null,   // podés poner un precio referencial por PC
    ...
  },

  tutorial: {
    youtubeId: ''           // pegá el ID cuando subas el video
  }
}
```

### Cambiar precios referenciales

Si querés que la calculadora muestre un estimado automático, poné un número en `annualPerPc` y/o `perpetualPerPc` (precio por PC). Si los dejás en `null`, la página muestra **“Cotización personalizada”** y el botón de WhatsApp, que es la opción recomendada para cotizar según cantidad de PCs.

### Video tutorial

Cuando publiques el video en YouTube, pegá solo el ID en `tutorial.youtubeId` (por ejemplo `dQw4w9WgXcQ`). El botón del tutorial abrirá el video en un modal dentro de la misma página.

---

## 5. Instaladores y descargas

La carpeta `downloads/` contiene los archivos de la versión.

| Archivo | Qué es |
|---|---|
| `CronoTimer-Setup-2.1.9.exe` | Servidor y panel de administración |
| `CronoTimer.Client.Setup.2.1.9.exe` | Cliente para cada PC |
| `CronoTimer-Instaladores-2.1.9.zip` | Ambos instaladores de Windows x64 |

Los instaladores y el ZIP figuran en `.gitignore`. Se distribuyen como archivos adjuntos del release.

### Subir los instaladores a GitHub Releases

1. En tu repositorio abrí **Releases → Draft a new release**.
2. Usá el tag **`V2.1.9`** que figura en `js/config.js`.
3. Adjuntá los tres archivos con los nombres de la tabla.
4. Publicá el release.

Al abrir el sitio desde el disco o en `localhost`, los botones descargan desde `downloads/`. En el sitio público abren los archivos de GitHub Releases.

### Verificar los instaladores

Cada tarjeta de descarga incluye el SHA-256 de su instalador. En PowerShell podés calcularlo con `Get-FileHash -Algorithm SHA256` y la ruta del archivo.

---

## 6. Estructura

```
.
├── index.html                  Página completa
├── css/styles.css              Sistema de diseño y responsive
├── js/config.js                Datos comerciales y enlaces (editar acá)
├── js/main.js                  Galería, calculadora, modales, descargas
├── assets/
│   ├── favicon.svg
│   ├── lan-center-background.jpg
│   └── screenshots/            Capturas reales del sistema
├── downloads/                  Instaladores locales (no se suben a git)
├── .gitignore
├── .nojekyll
└── README.md
```

---

## 6. Secciones de la página

- **Hero** con la imagen del LAN center y capturas reales del panel.
- **Funciones**: 15 módulos del sistema (estaciones, sesiones, caja, clientes, tarifas, tienda, pedidos, reportes, control remoto, lockscreen, permisos, puntos, alertas, backups y red local).
- **Tienda + Pedidos**: flujo de compra con saldo, stock y edición de pedidos.
- **Galería**: capturas ampliables del panel y del kiosco.
- **Cómo funciona**: instalación en cuatro pasos y note de red local sin internet.
- **Tutorial**: bloque preparado para el video de YouTube.
- **Planes**: licencia anual, permanente y cotización para varias sedes, con calculadora según cantidad de PCs.
- La sección **Descargas** reúne los instaladores, el ZIP con ambos archivos, los requisitos y los hashes.
- **FAQ** y cierre con contacto por WhatsApp.

---

## 7. Notas comerciales (para mantener el texto coherente)

- El **modo trial** permite operar con hasta **10 PCs activas** sin licencia.
- Las licencias se emiten **por cantidad de PCs**; el servidor no consume una licencia.
- Si una licencia anual vence, el sistema **no se bloquea**: pasa al modo básico de 10 PCs hasta que se renueve.
- Los datos viven en **SQLite local** en la PC del servidor.

Si cambiás alguna de estas condiciones comerciales, actualizá también los textos de `index.html` y las preguntas frecuentes.

---

## 8. Contacto

- WhatsApp: **+51 924 589 730**
- Email: **kennyaquinoamachi@gmail.com**
- Desarrollado por **Kenny Aquino**

---

© CronoTimer · Todos los derechos reservados.
