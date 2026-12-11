# Guía de interfaz de AnimeIndex

Tema oscuro con acento rojo, para que los pósteres destaquen. Los valores viven en `src/styles/variables.css`.

## Colores
| Uso | Variable | Valor |
|---|---|---|
| Marca (acentos y bordes activos) | `--color-marca` | `#ef4444` |
| Fondo de botones con texto blanco | `--color-accion` | `#dc2626` |
| Botón principal al pasar el cursor | `--color-marca-oscuro` | `#b91c1c` |
| Texto rojo sobre fondo rojizo | `--color-marca-texto` | `#fca5a5` |
| Fondo de la página | `--color-lienzo` | `#0a0a0a` |
| Fondo de paneles | `--color-fondo` | `#171717` |
| Superficie | `--color-superficie` | `#1f1f1f` |
| Texto principal | `--color-texto` | `#f5f5f5` |
| Texto secundario | `--color-texto-suave` | `#d4d4d4` |
| Texto tenue | `--color-texto-tenue` | `#9ca3af` |
| Bordes | `--color-borde` | `#2e2e2e` |
| Éxito | `--color-exito` | `#22c55e` |
| Error | `--color-error` | `#ef4444` |

## Tipografía
- Títulos: serif (Iowan Old Style, Palatino).
- Texto: fuente del sistema, sin descargas.
- Escala: 0.75, 0.875, 1, 1.125, 1.5, 2 y 2.7 rem.

## Espaciado y formas
- Espacios: 0.25, 0.5, 1, 1.5, 2, 3 y 4.5 rem.
- Radios: 8 px, 14 px, 22 px y píldora.
- Ancho máximo: 1180 px. Ancho de lectura: 68 caracteres.

## Componentes
| Componente | Uso |
|---|---|
| Botón | Variantes primario, secundario y fantasma; alto mínimo de 44 px |
| Tarjeta | Póster, puntuación, título, estado, formato y botón de favorito |
| Etiqueta | Datos cortos, como el formato |
| Estado | Mensajes de vacío y error, con una acción |
| Esqueleto | Carga de contenido |
| Barra de búsqueda y filtros | Búsqueda por texto combinada con formato y estado |
| Paginación | 6 animes por página |

## Diseño responsive
Funciona desde 320 px. La mayoría de los cambios a dos columnas ocurren a partir de 900 px.

## Accesibilidad
- Foco visible y enlace "Saltar al contenido".
- Campos con etiqueta y errores asociados.
- `aria-pressed` en filtros y favoritos.
- Se respeta la preferencia de movimiento reducido.
