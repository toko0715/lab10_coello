"use client";

import { useEffect, useState } from "react";

import { CharacterCard } from "@/app/components/character-card";
import type { Character, CharactersResponse } from "@/app/types/RickAndMorty";

type FilterState = {
  name: string;
  status: string;
  type: string;
  gender: string;
};

const initialFilters: FilterState = {
  name: "",
  status: "",
  type: "",
  gender: "",
};

export function CharacterSearch() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [data, setData] = useState<CharactersResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError(null);

      const searchParams = new URLSearchParams();

      if (filters.name.trim()) searchParams.set("name", filters.name.trim());
      if (filters.status.trim()) searchParams.set("status", filters.status);
      if (filters.type.trim()) searchParams.set("type", filters.type.trim());
      if (filters.gender.trim()) searchParams.set("gender", filters.gender);

      try {
        const response = await fetch(
          `https://rickandmortyapi.com/api/character${
            searchParams.toString() ? `?${searchParams.toString()}` : ""
          }`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("No se encontraron resultados");
        }

        const json = (await response.json()) as CharactersResponse;
        setData(json);
      } catch (requestError) {
        if (controller.signal.aborted) {
          return;
        }

        setData(null);
        setError(
          requestError instanceof Error
            ? requestError.message
            : "No se pudieron cargar los personajes"
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [filters]);

  const results = data?.results ?? [];

  return (
    <section className="space-y-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur">
      <div className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">
          Búsqueda CSR
        </p>
        <h2 className="text-2xl font-semibold text-white">
          Filtra por nombre, status, type y gender
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className="space-y-2 text-sm text-zinc-200">
          <span>Name</span>
          <input
            value={filters.name}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                name: event.target.value,
              }))
            }
            placeholder="Rick"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-cyan-400/60"
          />
        </label>
        <label className="space-y-2 text-sm text-zinc-200">
          <span>Status</span>
          <select
            value={filters.status}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                status: event.target.value,
              }))
            }
            className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-cyan-400/60"
          >
            <option value="">All</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-zinc-200">
          <span>Type</span>
          <input
            value={filters.type}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                type: event.target.value,
              }))
            }
            placeholder="Human"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-cyan-400/60"
          />
        </label>
        <label className="space-y-2 text-sm text-zinc-200">
          <span>Gender</span>
          <select
            value={filters.gender}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                gender: event.target.value,
              }))
            }
            className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-cyan-400/60"
          >
            <option value="">All</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </select>
        </label>
      </div>

      <div className="flex items-center justify-between gap-4 text-sm text-zinc-300">
        <p>
          {loading
            ? "Buscando personajes..."
            : data
            ? `${data.info.count} resultados encontrados`
            : "Escribe para buscar en tiempo real"}
        </p>
        <button
          type="button"
          onClick={() => setFilters(initialFilters)}
          className="rounded-full border border-white/10 px-4 py-2 font-medium text-white transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
        >
          Limpiar
        </button>
      </div>

      {error ? (
        <div className="rounded-2xl border border-rose-400/30 bg-rose-400/10 p-4 text-rose-100">
          {error}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {results.map((character: Character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </section>
  );
}
