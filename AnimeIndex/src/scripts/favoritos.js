// favoritos.js
// Guarda los favoritos en localStorage: un "cajón" del navegador que sobrevive
// aunque se cierre la pestaña. Solo guarda texto, por eso usamos JSON.
// Lo usan Card.astro (el botón del corazón) y favoritos.astro (la página).

const CLAVE = "animeindex:favoritos";

/** @returns {string[]} los id de los animes guardados */
export function leerFavoritos() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    // Texto dañado o navegador que bloquea el almacenamiento: empezamos sin favoritos
    return [];
  }
}

/** @param {string[]} ids */
function guardarFavoritos(ids) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(ids));
  } catch {
    // Modo privado o almacenamiento lleno: la página sigue funcionando, solo no se recuerda
  }
}

/**
 * Si el anime estaba guardado lo quita; si no, lo agrega.
 * @param {string} id
 * @returns {boolean} true si quedó guardada
 */
export function alternarFavorito(id) {
  const ids = leerFavoritos();
  const nuevos = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  guardarFavoritos(nuevos);
  // Aviso para quien quiera enterarse (la página de favoritos se redibuja con esto)
  document.dispatchEvent(new CustomEvent("favoritos:cambio", { detail: nuevos }));
  return nuevos.includes(id);
}