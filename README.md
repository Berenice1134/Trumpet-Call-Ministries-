# Trumpet Call Ministries México — Sitio Web Oficial

Sitio web institucional bilingüe (**Español / Inglés**) de **Trumpet Call Ministries México**, diseñado para presentar la labor del ministerio en el Estado de Tlaxcala: visitas domiciliares, misiones comunitarias, acompañamiento en el Hospital Infantil de Tlaxcala (HIT), voluntariado, donaciones y reportes de transparencia.

---

## Tecnologías principales

- **React 19** + **Vite 7** (SPA rápida con separación de chunks `vendor` e `icons`).
- **React Router DOM 7** (navegación por rutas y anclas internas `#seccion`).
- **Tailwind CSS 3** + estilos personalizados en [`src/styles.css`](src/styles.css).
- **Lucide React** para iconografía.
- **Supabase (opcional)** + respaldo en `localStorage` para el formulario de solicitudes de ayuda (ver [`FORMULARIO_AYUDA_BD.md`](FORMULARIO_AYUDA_BD.md)).
- **Hosting y dominio**: alojamiento en **Vercel** con dominio personalizado administrado en **Porkbun** (y soporte previo para **GitHub Pages** mediante `gh-pages` y `dist/404.html`).

---

## Instalación y comandos

Requisitos: **Node.js 18+** y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Compilar para producción (genera carpeta dist/)
npm run build

# 4. Previsualizar compilación de producción
npm run preview

# 5. Ejecutar linter (ESLint)
npm run lint

# 6. Publicar en GitHub Pages
npm run deploy
```

### Variables de entorno (opcional)

Copia `.env.example` a `.env` si deseas conectar el formulario de solicitudes de ayuda con Supabase o un webhook:

```env
VITE_SUPABASE_URL=https://TU_PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=TU_CLAVE_ANON_DE_SUPABASE
VITE_HELP_REQUEST_WEBHOOK_URL=
```

Si estas variables no están definidas, las solicitudes se guardan temporalmente en `localStorage` (`tcm_help_requests`) para evitar pérdida de datos durante pruebas.

---

## Estructura del proyecto

```text
c:\TCM
├── public/
│   └── assets/
│       ├── donaciones/            # Portada, planes de donación y kermés de invierno
│       ├── home/                  # Carrusel principal, mapa de Tlaxcala, video y CTA
│       ├── hospital-infantil/     # Fotos del HIT (encabezado, galería e hitos)
│       ├── misiones/              # Cartolandia, Día de Caridad, Asilo de San Judas e hitos
│       ├── reportes/              # Infografías y boletines en PDF (ES / EN)
│       ├── servicio-domiciliar/   # Fotos de visitas domiciliares y despensas
│       └── voluntarios/           # English Center, Senda de Vida, Leoncitas, etc.
├── src/
│   ├── components/                # Componentes reutilizables de interfaz
│   ├── context/                   # Contexto global de idioma (ES / EN)
│   ├── data/
│   │   └── translations.js        # Diccionario compartido de traducciones ES / EN
│   ├── services/
│   │   └── helpRequests.js        # Envío de solicitudes a Supabase / webhook / fallback local
│   ├── views/                     # Páginas principales de cada ruta
│   ├── App.jsx                    # Definición de rutas de la aplicación
│   ├── main.jsx                   # Punto de entrada y proveedores (Router + Idioma)
│   └── styles.css                 # Tokens visuales, utilidades y animaciones
├── FORMULARIO_AYUDA_BD.md         # Guía de configuración de Supabase para solicitudes
├── supabase-help-requests.sql     # Script SQL de la tabla help_requests
└── vite.config.js                 # Configuración de Vite, base URL y fallback 404.html
```

---

## Mapa de rutas y vistas

| Ruta | Vista | Contenido principal |
| :--- | :--- | :--- |
| `/` | [`src/views/Home.jsx`](src/views/Home.jsx) | Portada con collage rotativo, mapa de alcance en Tlaxcala, áreas del ministerio, línea del tiempo histórica y llamado a donar. |
| `/servicio-domiciliar` | [`src/views/HomeCare.jsx`](src/views/HomeCare.jsx) | Portada del programa domiciliar, galería de historias, zonas de cobertura (12 comunidades), trayectoria, impacto y planes de apadrinamiento. |
| `/misiones` y `/hospital-infantil` | [`src/views/HospitalVisit.jsx`](src/views/HospitalVisit.jsx) | Encabezado y galería del Hospital Infantil de Tlaxcala (HIT), línea de fechas importantes y secciones de Cartolandia, Día de Caridad y Asilo de San Judas. |
| `/voluntarios` | [`src/views/Volunteers.jsx`](src/views/Volunteers.jsx) | Grupos de voluntarios (English Center, Senda de Vida, Leoncitas, etc.), galerías con visor ampliado y testimonios. |
| `/donaciones` | [`src/views/Donations.jsx`](src/views/Donations.jsx) | Encabezado de donaciones, planes de apoyo (Servicio Domiciliar, Hospital, Regalo), datos bancarios copiables, carta de la directora, versículos bíblicos y galería de Kermés. |
| `/reportes` | [`src/views/Reports.jsx`](src/views/Reports.jsx) | Gráficos históricos de apoyo (2021–2026), fuentes de donación y visor/descarga de infografías PDF por periodo. |

Cualquier ruta desconocida redirige automáticamente a `/`.

---

## Componentes y módulos clave

- **`src/context/LanguageContext.jsx` y `src/context/useLanguage.js`**: Gestionan el estado global del idioma (`"es"` por defecto o `"en"`), actualizan `document.documentElement.lang` y exponen `t(key)`, `language`, `setLanguage` y `dictionary`.
- **`src/components/Layout.jsx`**: Envuelve todas las páginas con `Navbar`, `Footer`, botón flotante `BackToTop` (con acceso directo a WhatsApp), desplazamiento suave a anclas `#id` y animaciones de entrada por `IntersectionObserver`.
- **`src/components/Navbar.jsx`**: Barra de navegación fija con menús desplegables por sección, selector de idioma (`ES` / `EN`) y menú móvil.
- **`src/components/AutoImageCarousel.jsx`**: Carrusel automático cada 5 segundos con fondo difuminado, controles manuales e indicadores.
- **`src/components/FeaturedPhotoGallery.jsx`**: Galería destacada en modo carrusel o mosaico con visor en pantalla completa mediante `createPortal`.
- **`src/components/HelpRequestForm.jsx` + `src/services/helpRequests.js`**: Formulario validado que guarda solicitudes en Supabase y notifica por webhook si están configurados.

---

## Guía rápida para actualizar contenido

### 1. Imágenes (evitando duplicados entre secciones)

Coloca las imágenes dentro de la subcarpeta correspondiente en `public/assets/` y referencia las rutas siempre con `import.meta.env.BASE_URL` (o el helper `asset("...")` de cada vista) para que funcionen correctamente en GitHub Pages.

- **Hospital Infantil ([`src/views/HospitalVisit.jsx`](src/views/HospitalVisit.jsx))**:
  - `hospitalHeroPhotos`: fotos exclusivas del collage del encabezado (6 fotos).
  - `hospitalPhotos`: fotos de la galería interactiva inferior (excluye las del encabezado y las de hitos).
  - `hospitalMilestones`: fotos exclusivas de la línea del tiempo **Fechas importantes** (`photoSrc`).
- **Servicio Domiciliar ([`src/views/HomeCare.jsx`](src/views/HomeCare.jsx))**:
  - `homeCarePhotos` define el catálogo y cada sección selecciona claves únicas (`heroPhotoKeys`, `zonasPhotoKeys`, `impactPhotoKeys`, `activityPhotoKeys`).
- **Donaciones ([`src/views/Donations.jsx`](src/views/Donations.jsx))**:
  - Portada principal: `public/assets/donaciones/donaciones-principal.jpg`.
  - Planes de donación (`donationPlans`): `apoyo-mensual-domiciliar.jpg`, `opcion-mensual-hospital.jpg` y `opcion-regalo.jpg`.

### 2. Textos y traducciones

- Textos compartidos (navegación, etiquetas comunes, portada, hospital, voluntarios, donaciones): editar [`src/data/translations.js`](src/data/translations.js) en ambos bloques (`es` y `en`).
- Textos específicos de una vista: editar el objeto `*PageCopy` al inicio del archivo de la vista correspondiente (`homePageCopy`, `homeCarePageCopy`, `hospitalPageCopy`, `donationPageCopy`, etc.).

### 3. Reportes PDF

1. Guarda el PDF en español e inglés dentro de `public/assets/reportes/`.
2. Agrega una nueva entrada en `reportPeriods` dentro de [`src/views/Reports.jsx`](src/views/Reports.jsx).

---

## Despliegue y dominio

### Producción: Vercel + Porkbun

El proyecto vivirá en producción en **Vercel** con dominio personalizado registrado y administrado en **Porkbun**.

- **Configuración en Vercel**:
  - Framework Preset: `Vite`
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - Variables de entorno (si se usa Supabase): `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_HELP_REQUEST_WEBHOOK_URL`.
- **Conexión del dominio (Porkbun → Vercel)**:
  1. Agregar el dominio personalizado en *Project Settings → Domains* dentro de Vercel.
  2. Configurar en **Porkbun** los registros DNS indicados por Vercel (registro `A` para el dominio raíz `@` y `CNAME` para `www`).
  3. Una vez activo el dominio propio en Vercel, actualizar las URLs absolutas de Open Graph (`og:url`, `og:image`, `twitter:image`) en [`index.html`](index.html) con el dominio definitivo.
  - Nota: [`vite.config.js`](vite.config.js) ya está configurado con `base: '/'` y [`vercel.json`](vercel.json) incluye el rewrite SPA para que todas las subrutas (`/donaciones`, `/misiones`, etc.) funcionen al recargar.

### Entorno previo / pruebas: GitHub Pages

El archivo [`vite.config.js`](vite.config.js) mantiene actualmente `base: '/Trumpet-Call-Ministries-/'` y un plugin (`githubPagesSpaFallback`) que copia `dist/index.html` a `dist/404.html` para previsualizaciones en GitHub Pages:

```bash
npm run deploy
```
