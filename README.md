AnimeIndex — Catálogo de anime

Proyecto académico de Programación IV · Frontend (UNIAJC), Grupo 6.

Willian Castillo

AnimeIndex es un catálogo web para encontrar series y películas de anime enun solo lugar: sinopsis, puntuación, formato y estado a la vista, con filtrospor formato y estado, búsqueda por título y página de detalle por anime.
🔗 Sitio publicado

    URL:https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-6/


📄 Páginas del sitio
Página	Qué hace
Inicio (/)	Portada con hero, 3 animes destacados y explicación de cómo funciona el sitio
Catálogo (/catalogo)	Listado de 20 animes con buscador, filtros por formato y estado, conteo de resultados, estado vacío y paginación
Detalle (/detalle/[id])	Una página por anime con póster grande, título, etiquetas (formato, estado, episodios, puntuación), sinopsis y botón para guardar en favoritos
Favoritos (/favoritos)	Muestra solo los animes guardados (con localStorage), con conteo y estado vacío si no hay ninguno
Contacto (/contacto)	Formulario con Nombre, Email, Asunto y Mensaje, con validación del lado del cliente y mensaje de éxito
Acerca de (/acerca-de)	Explica el problema que resuelve, para quién es, decisiones de diseño y créditos de la API
⚙️ Cómo funciona
Datos

Los animes provienen de la API de Kitsu (https://kitsu.io/api/edge/anime),una API REST pública y gratuita sin autenticación. Todo el manejo de la APIvive en un solo archivo: src/services/api.js. Las páginas llamanobtenerAnimes() y obtenerAnimePorId(id).

Red de seguridad: si la API falla durante el build (timeout, red caída,rate limit), hay AbortSignal.timeout(8000), chequeo de respuesta.ok ytry/catch que cae a los datos de prueba (src/data/datos-de-prueba.js).El sitio nunca se rompe.
Búsqueda y filtros (JavaScript del lado del cliente)

Buscar: mientras se escribe, filtra por título, formato y estado. Nodistingue mayúsculas ni tildes (normaliza con NFD y quita diacríticos).
Filtros: por formato (TV, movie, OVA) y por estado (Finalizado, Enemisión). Las opciones se calculan con new Set() desde los datos reales.
Conteo: cambia con cada búsqueda, con singular/plural correcto("1 anime disponible" / "5 animes disponibles").
Estado vacío: si no hay resultados, aparece un mensaje con botón paralimpiar todo.
Paginación: 6 animes por página, con números y botones Anterior/Siguiente.Al filtrar vuelve a la página 1. Si hay una sola página, se esconde

Favoritos (localStorage)

Cada tarjeta tiene un corazón que guarda el ID del anime en localStorage(clave animeindex:favoritos).
La selección sobrevive a una recarga del navegador.
La página de Favoritos muestra solo los guardados, con conteo y estado vacío.
Quitar un favorito en la página de favoritos lo esconde sin recargar(usando un CustomEvent).

Detalle con getStaticPaths

Cada anime tiene su propia página estática (/detalle/1, /detalle/2, etc.).getStaticPaths genera una página por anime al momento del build.
🎨 Diseño

Tema oscuro con acento rojo
Responsive: una columna en móvil, dos columnas en escritorio (cambio a900 px). Probado a 320 px sin desplazamiento horizontal.
Accesibilidad: foco visible con teclado, aria-pressed en filtros yfavoritos, aria-current en paginación, role="status" en conteos,enlace para saltar al contenido.

📦 Estructura
text
```text
AnimeIndex/
├── public/
│   ├── favicon.svg
│   ├── .nojekyll
│   └── img/portada.svg
├── src/
│   ├── components/
│   │   ├── layout/       Header.astro, Footer.astro
│   │   ├── ui/           Boton.astro, Etiqueta.astro, Estado.astro, Esqueleto.astro
│   │   └── catalogo/     Card.astro, CardGrid.astro, Filtros.astro,
│   │                      BarraDeBusqueda.astro, Paginacion.astro
│   ├── layouts/          layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── catalogo.astro
│   │   ├── detalle/[id].astro
│   │   ├── favoritos.astro
│   │   ├── contacto.astro
│   │   └── acerca-de.astro
│   ├── services/         api.js
│   ├── scripts/          favoritos.js (localStorage)
│   ├── data/             datos-de-prueba.js
│   └── styles/           variables.css, global.css
├── astro.config.mjs
└── package.json
```

🔌 API

Fuente: Kitsu API — https://kitsu.io/api/edge/anime
Rate limit: ~100 requests por minuto
Idioma: los títulos y sinopsis vienen en inglés. Solo se traducen los
estados ("finished" → "Finalizado") y la puntuación (escala 0-100 → 0-10).
Los títulos no se traducen porque requeriría un servicio externo.
Campos: ver tabla detallada más abajo.

Campos de la tarjeta y de la API
Campo de la tarjeta
	
Campo de la API (Kitsu)
	
Cómo se obtiene
id	item.id	Directo (convertido a texto para las rutas)
titulo	attributes.canonicalTitle	Directo (en inglés)
formato	attributes.subtype	Directo ("TV", "movie", "OVA")
estado	attributes.status	Traducido ("finished" → "Finalizado", etc.)
episodios	attributes.episodeCount	Directo
puntuacion	attributes.averageRating	Traducido (string 0-100 → número 0-10)
genero	—	No disponible en la lista base (se omite)
sinopsis	attributes.synopsis	Directo (en inglés)
imagen	attributes.posterImage.large	Directo (URL HTTPS)

📌 Alcance (versión 1)

Incluye: portada con destacados, listado con buscador + filtros + paginación,
página de detalle por anime, favoritos con localStorage, contacto con validación,
acerca de, diseño responsive con tema oscuro.

No incluye: login de usuarios, reproducción de video, lista de episodios,
carrito de compras (no aplica — es un catálogo, no un e-commerce)
