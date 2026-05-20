import type {
  Character,
  CharacterFilter,
  CharactersResponse,
} from "@/app/types/RickAndMorty";

const API_BASE_URL = "https://rickandmortyapi.com/api";
const TEN_DAYS_IN_SECONDS = 60 * 60 * 24 * 10;

function buildCharacterSearchParams(filters: CharacterFilter) {
  const searchParams = new URLSearchParams();

  if (filters.name) searchParams.set("name", filters.name);
  if (filters.status) searchParams.set("status", filters.status);
  if (filters.type) searchParams.set("type", filters.type);
  if (filters.gender) searchParams.set("gender", filters.gender);
  if (filters.page) searchParams.set("page", String(filters.page));

  return searchParams;
}

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);

  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function getFirstCharacters(): Promise<CharactersResponse> {
  return fetchJson<CharactersResponse>(`${API_BASE_URL}/character`, {
    cache: "force-cache",
  });
}

export async function getAllCharacters(): Promise<Character[]> {
  const firstPage = await getFirstCharacters();
  const pages = firstPage.info.pages;

  if (pages === 1) {
    return firstPage.results;
  }

  const remainingPages = await Promise.all(
    Array.from({ length: pages - 1 }, async (_, index) => {
      const page = index + 2;
      return fetchJson<CharactersResponse>(
        `${API_BASE_URL}/character?page=${page}`,
        { cache: "force-cache" }
      );
    })
  );

  return [
    ...firstPage.results,
    ...remainingPages.flatMap((page) => page.results),
  ];
}

export async function getCharactersByFilters(
  filters: CharacterFilter
): Promise<CharactersResponse> {
  const searchParams = buildCharacterSearchParams(filters);
  const suffix = searchParams.toString();

  return fetchJson<CharactersResponse>(
    `${API_BASE_URL}/character${suffix ? `?${suffix}` : ""}`,
    { cache: "no-store" }
  );
}

export async function getCharacterBySlug(slug: string): Promise<Character> {
  if (/^\d+$/.test(slug)) {
    return fetchJson<Character>(`${API_BASE_URL}/character/${slug}`, {
      next: { revalidate: TEN_DAYS_IN_SECONDS },
    });
  }

  const response = await fetchJson<CharactersResponse>(
    `${API_BASE_URL}/character/?name=${encodeURIComponent(slug)}`,
    { next: { revalidate: TEN_DAYS_IN_SECONDS } }
  );

  const [character] = response.results;

  if (!character) {
    throw new Error("Character not found");
  }

  return character;
}

export const revalidateTenDays = TEN_DAYS_IN_SECONDS;
