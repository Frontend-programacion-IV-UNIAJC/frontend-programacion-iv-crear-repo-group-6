// api.js
// Todo lo que habla con Jikan API v4 vive aquí
const API = "https://api.jikan.moe/v4/anime";

const FORMATOS = {
  TV: "tv",
  Película: "movie",
  OVA: "ova",
};

const ESTADOS = {
  Finalizado: "complete",
  "En emisión": "airing",
};

// Normaliza cada objeto de Jikan al formato de nuestras tarjetas (Card.astro)
function adaptarAnime(item) {
  return {
    id: item.mal_id,
    titulo: item.title_english || item.title,
    formato: item.type || "TV",
    estado: item.status === "Finished Airing" ? "Finalizado" : "En emisión",
    episodios: item.episodes ?? 0,
    puntuacion: item.score ?? null,
    genero: item.genres?.[0]?.name || "Anime",
    sinopsis: item.synopsis || "Sin sinopsis disponible.",
    imagen: item.images?.webp?.large_image_url || item.images?.jpg?.large_image_url || "",
  };
}

export async function obtenerAnimes({ busqueda = "", formato = "", estado = "", pagina = 1 } = {}) {
  const params = new URLSearchParams({
    page: String(pagina),
    limit: "12",
    sfw: "true",
  });

  if (busqueda.trim()) params.set("q", busqueda.trim());
  if (FORMATOS[formato]) params.set("type", FORMATOS[formato]);
  if (ESTADOS[estado]) params.set("status", ESTADOS[estado]);

  const respuesta = await fetch(`${API}?${params.toString()}`);

  if (!respuesta.ok) {
    throw new Error(`Error al consultar Jikan (${respuesta.status})`);
  }

  const datos = await respuesta.json();
  const lista = Array.isArray(datos.data) ? datos.data : [];

  return {
    animes: lista.map(adaptarAnime),
    paginacion: datos.pagination || { current_page: pagina, last_visible_page: 1 },
  };
}

export async function obtenerAnimePorId(id) {
  const respuesta = await fetch(`${API}/${id}`);

  if (!respuesta.ok) {
    throw new Error(`No se pudo obtener el anime (${respuesta.status})`);
  }

  const datos = await respuesta.json();
  return datos.data ? adaptarAnime(datos.data) : null;
}