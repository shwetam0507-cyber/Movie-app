"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";

type SearchFormProps = {
  compact?: boolean;
};

export default function SearchForm({ compact = false }: SearchFormProps) {
  const router = useRouter();
  const [movie, setMovie] = useState("");

  function submitMovie(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push(`/search/${encodeURIComponent(movie.trim())}`);
  }

  return (
    <form onSubmit={submitMovie} className="w-full">
      {!compact && (
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-red-400">
          Search movies
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
          <input
            className="w-full rounded-xl border border-zinc-700 bg-zinc-900/80 py-3.5 pl-12 pr-4 text-white placeholder:text-zinc-500 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
            value={movie}
            onChange={(e) => setMovie(e.target.value)}
            type="search"
            name="movie"
            placeholder="Search by title, actor, or genre..."
            required
            pattern="[\w ]{3,}"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-red-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-500 active:scale-[0.98]"
        >
          Search
        </button>
      </div>
    </form>
  );
}
