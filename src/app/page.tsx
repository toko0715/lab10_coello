import { CharacterCard } from "@/app/components/character-card";
import { CharacterSearch } from "@/app/components/character-search";
import { getFirstCharacters } from "@/app/lib/rickAndMorty";

export const dynamic = "force-static";

export default async function Home() {
  const characters = await getFirstCharacters();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_34%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">
            Rick and Morty API
          </p>
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Personajes de Rick and Morty con SSR, SSG e ISR
            </h1>
            <p className="text-base leading-7 text-slate-300 sm:text-lg">
              La página principal consume la primera página del API desde el
              servidor con caché forzado. La búsqueda se resuelve en el cliente
              y el detalle se pre-renderiza por ID o nombre con revalidación
              cada 10 días.
            </p>
          </div>
        </header>

        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">
                SSR + SSG
              </p>
              <h2 className="text-2xl font-semibold text-white">
                Primera página del listado
              </h2>
            </div>
            <p className="text-sm text-slate-300">
              {characters.info.count} personajes totales ·{" "}
              {characters.info.pages} páginas
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {characters.results.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        </section>

        <CharacterSearch />
      </div>
    </main>
  );
}
