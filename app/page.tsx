import Link from "next/link";
import Header from "./header";
import Footer from "./footer";
import SearchForm from "../components/SearchForm";

const popularSearches = ["Batman", "Avatar", "Inception", "Interstellar", "Avengers"];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
      <Header />

      <section className="relative overflow-hidden px-6 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(239,68,68,0.15),transparent_55%)]" />
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-red-600/10 blur-3xl" />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="mb-4 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-red-300">
            Explore IMDB data
          </span>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">
            Discover Your Next
            <span className="block bg-gradient-to-r from-red-400 to-orange-300 bg-clip-text text-transparent">
              Favorite Movie
            </span>
          </h1>

          <p className="mb-10 max-w-2xl text-lg text-zinc-400">
            Search thousands of movies, view posters, cast details, ratings, and
            jump straight to IMDB.
          </p>

          <div className="w-full max-w-2xl">
            <SearchForm />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-zinc-500">Popular:</span>
            {popularSearches.map((title) => (
              <Link
                key={title}
                href={`/search/${encodeURIComponent(title)}`}
                className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-1.5 text-sm text-zinc-300 transition hover:border-red-500/50 hover:text-white"
              >
                {title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Why MovieHub?</h2>
            <p className="mt-1 text-zinc-400">Fast search, clean results, rich details.</p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Instant Search",
              desc: "Find movies by title and explore matching results in seconds.",
            },
            {
              title: "Rich Details",
              desc: "See year, cast, rank, poster, and direct IMDB links.",
            },
            {
              title: "Modern UI",
              desc: "A clean dark interface built for comfortable browsing.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:border-zinc-700 hover:bg-zinc-900"
            >
              <h3 className="mb-2 text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
