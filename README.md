AnimeIndex — Catálogo de anime

Proyecto académico de Programación IV · Frontend (UNIAJC), Grupo 6. Catálogo paraencontrar series y películas de anime en un solo lugar: sinopsis, puntuación,formato y estado a la vista, con filtros por formato y estado, búsqueda portítulo y página de detalle por anime.

Integrante: Willian Castillo
Publicación
Qué	Enlace
Sitio publicado (portada)	https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-6/
Catálogo publicado	https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-6/catalogo
Un detalle de anime	https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-6/detalle/1
Pull request fusionado en main	pegar aquí el enlace del PR
Cómo correrlo

npm installnpm run dev       # http://localhost:4321/  (base '/' en desarrollo)npm run build     # genera dist/ (una página por anime)npm run preview   # el sitio tal como se publicaríanpm run deploy    # construye y sube dist/ a la rama gh-pages

    En desarrollo base es '/' para que localhost:4321/ funcione sin
    prefijo. En producción (npm run build / npm run deploy) base cambia a
    '/frontend-programacion-iv-crear-repo-group-6/' para GitHub Pages. Esto se
    decide con process.env.NODE_ENV en astro.config.mjs.

API

    Fuente: Kitsu API — https://kitsu.io/api/edge/anime
    Dónde se usa: solo en src/services/api.js. Las páginas llaman
    obtenerAnimes() y obtenerAnimePorId(id).
    Si la API falla durante el build: el fetch tiene
    AbortSignal.timeout(8000), se revisa respuesta.ok y hay try/catch
    que devuelve los datos de prueba (src/data/datos-de-prueba.js). El sitio
    no se rompe y muestra un aviso en la interfaz cuando cae al respaldo.
    Idioma: Kitsu entrega títulos y sinopsis en inglés. Solo se
    traducen los estados ("finished" → "Finalizado", "current" →
    "En emisión"), porque aparecen en los filtros y las tarjetas. Los
    títulos y sinopsis no se traducen porque requeriría un servicio externo
    (DeepL, Google Translate) que añade complejidad y puntos de fallo.
    Rate limit: Kitsu permite ~100 requests por minuto, mucho más
    permisivo que la API de Jikan (que fue discontinuada el 1-oct-2026 y
    motivó la migración a Kitsu).

Campos de la tarjeta y de la API
Campo de la tarjeta
	
Campo de la API (Kitsu)
	
Cómo se obtiene
id	item.id	Directo (convertido a texto con String() para las rutas)
titulo	attributes.canonicalTitle (fallback: titles.en, .en_jp)	Directo (en inglés)
formato	attributes.subtype	Directo (en inglés: "TV", "movie", "OVA")
estado	attributes.status	Traducido ("finished" → "Finalizado", "current" → "En emisión", "upcoming" → "Próximamente")
episodios	attributes.episodeCount	Directo
puntuacion	attributes.averageRating	Traducido (string 0-100 → número 0-10, dividido por 10 y redondeado a 1 decimal)
genero	—	No disponible en la lista base de Kitsu. Requiere petición separada a /anime/{id}/genres. Se omite (la tarjeta no muestra etiqueta de género).
sinopsis	attributes.synopsis	Directo (en inglés)
imagen	attributes.posterImage.large (fallback: .medium, .original)	Directo (URL completa HTTPS)

Lo que no viene en la API no se inventa: si falta un campo, la página
muestra un valor por defecto y nunca undefined:

    Sin averageRating → puntuacion = null, la tarjeta no muestra la
    etiqueta de puntaje.
    Sin posterImage → imagen = "", la tarjeta muestra el fondo de
    superficie como placeholder.
    Sin synopsis → se muestra "Sin sinopsis disponible para este título"
    en la página de detalle.
    Sin episodeCount → episodios = 0, la tarjeta no muestra la etiqueta
    de episodios (condición episodios > 0).

Pregunta del taller (portada)

    ¿En qué ancho pasa la portada de una a dos columnas y qué línea del CSS lo decide?

En la portada de AnimeIndex el cambio ocurre a 900 px, y lo decide la
regla @media (min-width: 900px) sobre el contenedor .portada_interior
en src/pages/index.astro:
css

@media (min-width: 900px) {
  .portada_interior {
    grid-template-columns: 1.05fr 0.95fr;
    gap: var(--esp-6);
    padding-top: var(--esp-7);
    padding-bottom: var(--esp-7);
  }
}

Por debajo de 900 px el grid no tiene grid-template-columns definido, así
que se apila en una sola columna (texto arriba, imagen abajo). En el detalle
(/detalle/[id]) el mismo breakpoint de 900 px decide el cambio a dos
columnas sobre .detalle_cabecera.
Estructura
text

AnimeIndex/
├── public/
│   ├── favicon.svg
│   ├── favicon.ico
│   ├── .nojekyll              ← evita que Jekyll borre _astro/ (CSS)
│   └── img/
│       └── portada.svg        ← ilustración de la portada
├── src/
│   ├── components/
│   │   ├── layout/            Header.astro, Footer.astro
│   │   ├── ui/                Boton.astro, Etiqueta.astro, Estado.astro, Esqueleto.astro
│   │   └── catalogo/          Card.astro, CardGrid.astro, Filtros.astro, BarraDeBusqueda.astro, Paginacion.astro
│   ├── layouts/               layout.astro
│   ├── pages/
│   │   ├── index.astro        ← portada con 3 destacados
│   │   ├── catalogo.astro     ← listado con filtros
│   │   ├── detalle/[id].astro ← una página por anime (getStaticPaths)
│   │   ├── favoritos.astro
│   │   ├── contacto.astro
│   │   ├── acerca-de.astro
│   │   └── estados.astro
│   ├── services/              api.js  ← único archivo que habla con la API
│   ├── data/                  datos-de-prueba.js (respaldo si la API falla)
│   └── styles/                variables.css, global.css
├── astro.config.mjs           ← base dinámica: '/' en dev, '/group-6/' en prod
├── package.json               ← script deploy con gh-pages --dotfiles
└── tsconfig.json

Evidencia de la entrega

    Captura de Settings → Pages con la fuente gh-pages
    Capturas del listado y de un detalle a 320 px y en escritorio, al lado del mockup
    Captura del build con la dirección de la API mal escrita (debe terminar y mostrar el aviso)
    Prueba de 320 px: document.documentElement.scrollWidth === document.documentElement.clientWidth → true

Alcance (versión 1)

Incluye: portada con destacados, listado con filtros por formato y estado,
búsqueda por título, página de detalle por anime con sinopsis y etiquetas,
navegación completa (Header + Footer), diseño responsive con tema oscuro y
acento rojo.

No incluye: login de usuarios (descartado del mockup final), reproducción
de video, lista de episodios por anime, sistema de favoritos funcional
(el botón existe pero no persiste — se implem
