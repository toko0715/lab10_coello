import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getAllCharacters, getCharacterBySlug } from "@/app/lib/rickAndMorty";

export const revalidate = 864000;

export async function generateStaticParams() {
  const characters = await getAllCharacters();

  return characters.flatMap((character) => [
    { slug: String(character.id) },
    { slug: character.name },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  try {
    const character = await getCharacterBySlug(slug);

    return {
      title: `${character.name} | Rick and Morty`,
      description: `${character.name} (${character.status}) - ${character.species}`,
    };
  } catch {
    return {
      title: "Character not found",
    };
  }
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <dt className="text-sm uppercase tracking-[0.25em] text-cyan-200/60">
        {label}
      </dt>
      <dd className="mt-2 text-sm text-white">{value}</dd>
    </div>
  );
}

export default async function CharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const character = await getCharacterBySlug(slug).catch(() => null);

  if (!character) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_34%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <Link
          href="/"
          className="w-fit rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
        >
          ← Volver al inicio
        </Link>

        <section className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur lg:grid-cols-[340px_1fr]">
          <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
            <Image
              src={character.image}
              alt={character.name}
              fill
              sizes="(max-width: 1024px) 100vw, 340px"
              className="object-cover"
              loading="lazy"
            />
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">
                Detail ISR
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-4xl font-semibold tracking-tight">
                  {character.name}
                </h1>
                <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-sm font-semibold text-cyan-100 ring-1 ring-cyan-300/30">
                  #{character.id}
                </span>
              </div>
              <p className="max-w-3xl text-slate-300">
                Este detalle se genera estáticamente para el ID y el nombre, y
                se revalida cada 10 días para mantener el contenido fresco sin
                perder el beneficio del caché.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <DetailRow label="Status" value={character.status} />
              <DetailRow label="Species" value={character.species} />
              <DetailRow label="Type" value={character.type || "—"} />
              <DetailRow label="Gender" value={character.gender} />
              <DetailRow label="Origin" value={character.origin.name} />
              <DetailRow label="Last location" value={character.location.name} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <DetailRow label="Origin URL" value={character.origin.url || "—"} />
              <DetailRow
                label="Location URL"
                value={character.location.url || "—"}
              />
              <DetailRow label="URL" value={character.url} />
              <DetailRow label="Created" value={character.created} />
            </div>
          </div>
        </section>

        <section className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">
              Episodios en los que aparece
            </h2>
            <p className="text-sm text-slate-300">
              Total: {character.episode.length}
            </p>
            <div className="grid gap-3">
              {character.episode.map((episodeUrl) => (
                <div
                  key={episodeUrl}
                  className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-200"
                >
                  {episodeUrl}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Justificación</h2>
            <ul className="space-y-3 text-sm leading-6 text-slate-300">
              <li>
                <strong className="text-white">SSG en home:</strong> el listado
                principal es estable y conviene servirlo desde caché para bajar
                latencia.
              </li>
              <li>
                <strong className="text-white">CSR en búsqueda:</strong> la
                experiencia depende de la interacción del usuario y cambia en
                tiempo real con hooks.
              </li>
              <li>
                <strong className="text-white">ISR en detalle:</strong> el
                contenido es individual, puede cambiar menos frecuentemente y se
                beneficia de regeneración periódica.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
