import Link from "next/link";
import Header from "../header";
import Footer from "../footer";
import { FiArrowLeft, FiFilm } from "react-icons/fi";

export default function About() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
      <Header />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <FiArrowLeft />
          Back to home
        </Link>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-8 md:p-10">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600/15 text-red-400">
            <FiFilm className="h-7 w-7" />
          </div>

          <h1 className="text-3xl font-bold md:text-4xl">About MovieHub</h1>

          <p className="mt-4 text-lg leading-relaxed text-zinc-300">
            MovieHub is a Next.js movie search app that lets you explore movie
            information using live IMDB data. Search by title, browse results
            with posters, and open detailed pages with cast, year, rank, and
            direct IMDB links.
          </p>

          <p className="mt-4 leading-relaxed text-zinc-400">
            Built to practice server-side rendering, dynamic routing, and API
            integration in Next.js — with a clean, modern interface for movie
            lovers.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
