# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

La API de Kitsu devuelve los títulos y las sinopsis en inglés. No tiene un parámetro para solicitarlos en español, y traducir cada título individualmente requeriría un servicio de traducción adicional que escapa al alcance de este proyecto

Lo que sí se traduce (en src/services/api.js, función adaptarAnime):
    Estado: Kitsu usa "finished", "current", "upcoming". El adaptadorlos traduce a "Finalizado", "En emisión", "Próximamente" porque aparecen en la interfaz (filtros, tarjetas, detalle) y deben estar enespañol
    Puntuación: Kitsu devuelve averageRating como string en escala 0-100 el adaptador lo convierte a número 0-10 (dividiendo por 10) para coincidircon el formato habitual de puntajes de anime

Lo que no se traduce:
    Títulos: se muestran tal cual los devuelve Kitsu (canonicalTitle),generalmente en inglés o romanji. Ejemplo: "Cowboy Bebop", "Trigun".
    Sinopsis: se muestra el texto original en inglés. Traducirlo requeriríaun servicio externo (ej: DeepL API, Google Translate API) que añadecomplejidad y posibles puntos de fallo.

Esta decisión se documentó siguiendo la indicación del Taller de DatosReales desde la API: "Si su API también viene en otro idioma, documéntenloen el README".

## Tabla de mapeo de campos

Cada campo de la tarjeta (`Card.astro`) y de la página de detalle (`detalle/[id].astro`) proviene de un campo específico de la API de Kitsu. La columna **Cómo se obtiene** indica si el valor se toma directo, se traduce o se estima.

| Campo de la tarjeta | Campo de la API (Kitsu) | Cómo se obtiene |
| :--- | :--- | :--- |
| `id` | `item.id` | Directo |
| `titulo` | `attributes.canonicalTitle` (fallback: `attributes.titles.en`, `.en_jp`) | Directo (en inglés) |
| `formato` | `attributes.subtype` | Directo (en inglés: `"TV"`, `"movie"`, `"OVA"`) |
| `estado` | `attributes.status` | Traducido (`"finished"` → `"Finalizado"`, `"current"` → `"En emisión"`, `"upcoming"` → `"Próximamente"`) |
| `episodios` | `attributes.episodeCount` | Directo |
| `puntuacion` | `attributes.averageRating` | Traducido (string `0-100` → número `0-10`, dividido por 10 y redondeado a 1 decimal) |
| `genero` | — | No disponible en la lista base de Kitsu. Requiere una petición separada a `/anime/{id}/genres`. Por ahora se omite (la tarjeta no muestra etiqueta de género). |
| `sinopsis` | `attributes.synopsis` | Directo (en inglés) |
| `imagen` | `attributes.posterImage.large` (fallback: `.medium`, `.original`) | Directo (URL de imagen) |
