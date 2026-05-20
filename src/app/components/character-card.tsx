import Image from "next/image";
import Link from "next/link";

import type { Character } from "@/app/types/RickAndMorty";

function statusClasses(status: Character["status"]) {
  switch (status) {
    case "Alive":
      return "bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/30";
    case "Dead":
      return "bg-rose-500/15 text-rose-200 ring-1 ring-rose-400/30";
    default:
      return "bg-zinc-500/15 text-zinc-200 ring-1 ring-zinc-400/30";
  }
}

export function CharacterCard({ character }: { character: Character }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/20 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/10">
      <Link href={`/character/${encodeURIComponent(character.name)}`}>
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={character.image}
            alt={character.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </Link>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/70">
              #{character.id}
            </p>
            <h3 className="mt-1 text-xl font-semibold text-white">
              {character.name}
            </h3>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${statusClasses(
              character.status
            )}`}
          >
            {character.status}
          </span>
        </div>

        <dl className="grid grid-cols-2 gap-3 text-sm text-zinc-200/85">
          <div className="rounded-2xl bg-black/20 p-3">
            <dt className="text-zinc-400">Species</dt>
            <dd className="mt-1 font-medium text-white">{character.species}</dd>
          </div>
          <div className="rounded-2xl bg-black/20 p-3">
            <dt className="text-zinc-400">Gender</dt>
            <dd className="mt-1 font-medium text-white">{character.gender}</dd>
          </div>
          <div className="col-span-2 rounded-2xl bg-black/20 p-3">
            <dt className="text-zinc-400">Location</dt>
            <dd className="mt-1 font-medium text-white">
              {character.location.name}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-2 text-sm">
          <Link
            href={`/character/${character.id}`}
            className="rounded-full bg-cyan-400 px-4 py-2 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Ver por ID
          </Link>
          <Link
            href={`/character/${encodeURIComponent(character.name)}`}
            className="rounded-full border border-white/15 px-4 py-2 font-semibold text-white transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
          >
            Ver por nombre
          </Link>
        </div>
      </div>
    </article>
  );
}
