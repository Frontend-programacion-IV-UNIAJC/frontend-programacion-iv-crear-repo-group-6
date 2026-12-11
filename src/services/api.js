// api.js
// Todo lo que habla con Kitsu vive aquí: pide los datos, los adapta
// y usa los datos de prueba si la API no responde.
// Docs: https://kitsu.docs.apiary.io/
import { animesPrueba } from "../data/datos-de-prueba.js";

const API = "https://kitsu.io/api/edge/anime";

// Kitsu pide este header para responder en formato JSON:API
const HEADERS = {
  Accept: "application/vnd.api+json",
};

// Normaliza cada objeto de Kitsu (JSON:API) al formato de nuestras tarjetas (Card.astro)
function adaptarAnime(item) {
  const attrs = item.attributes || {};

  // Kitsu devuelve averageRating como string en escala 0-100.
  // Lo convertimos a número 0-10 (redondeado a 1 decimal).
  const ratingRaw = parseFloat(attrs.averageRating);
  const puntuacion = isNaN(ratingRaw) ? null : Math.round(ratingRaw / 10 * 10) / 10;

  // Kitsu usa "finished" / "current" / "upcoming"; lo traducimos al español del catálogo
  const estadoTraducido =
    attrs.status === "finished" ? "Finalizado"
    : attrs.status === "current" ? "En emisión"
    : attrs.status === "upcoming" ? "Próximamente"
    : attrs.status || "—";

  return {
    id: item.id,
    titulo: attrs.canonicalTitle || attrs.titles?.en || attrs.titles?.en_jp || "Sin título",
    formato: attrs.subtype || "TV",
    estado: estadoTraducido,
    episodios: attrs.episodeCount ?? 0,
    puntuacion,
    // Kitsu no devuelve géneros en la lista base (requiere petición separada).
    // Lo dejamos vacío: la tarjeta simplemente no muestra etiqueta de género.
    genero: "",
    sinopsis: attrs.synopsis || "Sin sinopsis disponible.",
    imagen: attrs.posterImage?.large || attrs.posterImage?.medium || attrs.posterImage?.original || "",
  };
}

async function pedirAnimes() {
  const params = new URLSearchParams({
    "page[limit]": "20",
    sort: "popularityRank",
  });

  try {
    // Si Kitsu no responde en 8 segundos, se cancela y se usa el respaldo
    const respuesta = await fetch(`${API}?${params}`, {
      headers: HEADERS,
      signal: AbortSignal.timeout(8000),
    });
    if (!respuesta.ok) throw new Error(`Kitsu respondió ${respuesta.status}`);

    const datos = await respuesta.json();
    if (!datos.data?.length) throw new Error("Kitsu no devolvió animes");

    return { animes: datos.data.map(adaptarAnime), usandoRespaldo: false };
  } catch {
    return { animes: animesPrueba, usandoRespaldo: true };
  }
}

// Una sola consulta compartida por todas las páginas del build
let consulta;

/** @returns {Promise<{ animes: import("./tipos").Anime[], usandoRespaldo: boolean }>} */
export function obtenerAnimes() {
  consulta ??= pedirAnimes();
  return consulta;
}