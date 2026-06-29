const BASE_URL = "https://imdb.iamidiotareyoutoo.com/search";

export interface MovieItem {
  "#TITLE": string;
  "#YEAR": number;
  "#IMDB_ID": string;
  "#RANK": number;
  "#ACTORS": string;
  "#AKA": string;
  "#IMDB_URL": string;
  "#IMDB_IV": string;
  "#IMG_POSTER": string;
  photo_width: number;
  photo_height: number;
}

export interface MovieSearchResponse {
  description: MovieItem[];
}

async function fetchMovies(query: string): Promise<MovieSearchResponse> {
  const res = await fetch(`${BASE_URL}?q=${encodeURIComponent(query)}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch movies: ${res.status}`);
  }

  const data = await res.json();
  return {
    description: Array.isArray(data?.description) ? data.description : [],
  };
}

export async function Movies(movie: string) {
  return fetchMovies(movie);
}

export async function Movie(id: string) {
  return fetchMovies(id);
}
