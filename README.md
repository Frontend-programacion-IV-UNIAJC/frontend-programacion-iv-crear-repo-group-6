# AnimeIndex

Muchos sitios de anime saturan la pantalla antes de mostrar lo esencial. AnimeIndex reúne sinopsis, puntuación, formato y estado en un catálogo claro para decidir qué ver.

## Sitio publicado
https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-6/

## Captura
![Inicio de AnimeIndex](docs/04-Evidencias/capturas/PC/inicio.png)

## Integrantes
| Nombre | GitHub | Aporte |
|---|---|---|
| Willian Estiven Castillo Perdomo | [@WillianC17](https://github.com/WillianC17) | Estructura en Astro, API, catálogo, JavaScript, accesibilidad, evidencias y publicación |
| hmelo-max | [@hmelo-max](https://github.com/hmelo-max) | Briefing, boceto y mockup |

## Pantallas
| Ruta | Descripción |
|---|---|
| `/` | Presentación, destacados y acceso al catálogo |
| `/catalogo` | Búsqueda, filtros y paginación |
| `/catalogo/[id]` | Ficha de cada anime, con botón para guardar |
| `/favoritos` | Animes guardados en este navegador |
| `/contacto` | Formulario validado |
| `/acerca-de` | Problema, decisiones y créditos |
| `/404` | Página no encontrada |
| `/estados` | Referencia de cargando, datos, vacío y error |

## API
[Kitsu](https://kitsu.docs.apiary.io/): los 20 animes más populares (título, formato, estado, episodios, puntuación, sinopsis y póster). Se consulta al compilar en `src/services/api.js`, que adapta la respuesta. Si falla, usa `src/data/datos-de-prueba.js`. Títulos y sinopsis llegan en inglés.

## JavaScript en el navegador
- Búsqueda sin distinguir tildes ni mayúsculas, combinada con filtros.
- Paginación de 6 en 6 y conteo de resultados.
- Favoritos guardados con `localStorage`, que se mantienen al recargar.
- Validación del formulario (no envía datos a un servidor).

## Estados
| Estado | Dónde se ve |
|---|---|
| Cargando | Esqueleto de carga en `/estados` |
| Sin resultados | Catálogo, cuando la búsqueda o los filtros no encuentran nada |
| Vacío | Favoritos sin animes guardados |
| Error | Ejemplo en `/estados` y aviso en el catálogo si la API falla |

## Ejecutar localmente
Requiere Node 22.22 o superior.
```bash
git clone https://github.com/Frontend-programacion-IV-UNIAJC/frontend-programacion-iv-crear-repo-group-6.git
cd frontend-programacion-iv-crear-repo-group-6
npm install
npm run dev
```
Para comprobar el proyecto:
```bash
npm run build
npx astro check
```

## Publicar
`npm run deploy` compila y sube `dist/` a la rama `gh-pages`. `astro.config.mjs` define `base` con el nombre del repositorio y `public/.nojekyll` permite que GitHub Pages sirva la carpeta `_astro`.

En GitHub: Settings → Pages → Deploy from a branch → `gh-pages` / (root).

Si en Windows (PowerShell) aparece "Filename too long":
```powershell
$env:CACHE_DIR = "$env:TEMP\ghp"; npm run deploy
```

## Estructura
```text
docs/                documentación y evidencias
public/              .nojekyll, favicon, img
src/components/      catalogo, layout, ui
src/data/            datos de prueba
src/layouts/         Layout.astro
src/pages/           rutas del sitio
src/scripts/         favoritos.js
src/services/        api.js, tipos.ts
src/styles/          variables.css, global.css
```

## Diseño responsive
La interfaz se adapta desde 320 px de ancho hasta escritorio.

## Accesibilidad
Navegación con teclado y títulos en orden. Incluye `lang="es"`, enlace para saltar al contenido, foco visible, etiquetas en los campos, errores con `aria-describedby` y `aria-invalid`, `aria-pressed` en filtros y favoritos, y conteos con `role="status"`.

## Rendimiento (Lighthouse móvil)
| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---|---|---|---|
| `/` | 93 | 100 | 100 | 100 |
| `/catalogo` | 97 | 100 | 100 | 100 |
| `/catalogo/[id]` | 99 | 100 | 100 | 100 |
| `/favoritos` | 100 | 100 | 100 | 100 |
| `/contacto` | 100 | 100 | 100 | 100 |
| `/acerca-de` | 100 | 100 | 100 | 100 |

## Documentación y evidencias
- [Documentación](docs/)
- [Capturas](docs/04-Evidencias/capturas/)
- [Informes de Lighthouse](docs/04-Evidencias/lighthouse/)

## Decisiones de diseño
- Tema oscuro con acento rojo para que destaquen los pósteres.
- Títulos con serif y texto con fuente del sistema, sin descargar fuentes.
- Tarjetas en cuadrícula adaptable y detalle en dos columnas en escritorio.
- Colores y espaciados centralizados en `variables.css`.

## Créditos
Datos e imágenes de [Kitsu](https://kitsu.io). Hecho con [Astro](https://astro.build). Programación IV Frontend, UNIAJC, 2026.