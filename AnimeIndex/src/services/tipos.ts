export interface Anime {
  id: string | number;
  titulo: string;
  formato: string;
  estado: string;
  episodios: number;
  puntuacion: number | null;
  genero: string;
  sinopsis: string;
  imagen: string;
}
