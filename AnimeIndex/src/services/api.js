// api.js
// Todo lo que habla con Kitsu API vive aquí.
// Kitsu es una API REST pública y gratuita (sin auth) basada en la comunidad de anime.
// Docs: https://kitsu.docs.apiary.io/
// Diferencias clave vs Jikan:
//   - Formato JSON:API (data[] con attributes anidados)
//   - Paginación por offset (no por número de página)
//   - averageRating en escala 0-100 (lo convertimos a 0-10)
//   - subtype en mayúsculas: "TV", "movie", "OVA"

const API = "https://kitsu.io/api/edge/anime";

// Kitsu pide este header para responder en formato JSON:API
const HEADERS = {
  Accept: "application/vnd.api+json",
};

// Mapea nuestros formatos a los subtipos de Kitsu
const FORMATOS = {
  TV: "TV",
  Película: "movie",
  OVA: "OVA",
};

// Mapea nuestros estados a los estados de Kitsu
const ESTADOS = {
  Finalizado: "finished",
  "En emisión": "current",
};

// Normaliza cada objeto de Kitsu (JSON:API) al formato de nuestras tarjetas (Card.astro)
function adaptarAnime(item) {
  const attrs = item.attributes || {};

  // Kitsu devuelve averageRating como string en escala 0-100.
  // Lo convertimos a número 0-10 (redondeado a 1 decimal) para coincidir con Jikan.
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

export async function obtenerAnimes({ busqueda = "", formato = "", estado = "", pagina = 1 } = {}) {
  const limit = 20;
  const offset = (pagina - 1) * limit;

  const params = new URLSearchParams();
  params.set("page[limit]", String(limit));
  params.set("page[offset]", String(offset));
  params.set("sort", "popularityRank");

  if (busqueda.trim()) params.set("filter[text]", busqueda.trim());
  if (FORMATOS[formato]) params.set("filter[subtype]", FORMATOS[formato]);
  if (ESTADOS[estado]) params.set("filter[status]", ESTADOS[estado]);

  // AbortSignal.timeout(8000): si Kitsu no responde en 8 segundos,
  // el fetch se cancela y cae al catch del catálogo (datos de prueba).
  const respuesta = await fetch(`${API}?${params.toString()}`, {
    headers: HEADERS,
    signal: AbortSignal.timeout(8000),
  });

  if (!respuesta.ok) {
    throw new Error(`Error al consultar Kitsu (${respuesta.status})`);
  }

  const datos = await respuesta.json();
  const lista = Array.isArray(datos.data) ? datos.data : [];
  const total = datos.meta?.count ?? lista.length;

  return {
    animes: lista.map(adaptarAnime),
    paginacion: {
      current_page: pagina,
      last_visible_page: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function obtenerAnimePorId(id) {
  const respuesta = await fetch(`${API}/${id}`, {
    headers: HEADERS,
    signal: AbortSignal.timeout(8000),
  });

  if (!respuesta.ok) {
    throw new Error(`No se pudo obtener el anime (${respuesta.status})`);
  }

  const datos = await respuesta.json();
  return datos.data ? adaptarAnime(datos.data) : null;
}