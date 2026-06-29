import Header from "../../header";
import Footer from "../../footer";
import Link from "next/link";
import { Movie } from "@/services/api";
import { FiArrowLeft, FiExternalLink, FiStar } from "react-icons/fi";

interface MoviePageProps {
  params: Promise<{ slug: string }>;
}

export default async function Moviedetails({ params }: MoviePageProps) {
  const { slug } = await params;
  const data = await Movie(slug);
  const movie = data.description[0];

  if (!movie) {
    return (
      <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
          <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/50 p-12 text-center">
            <h2 className="text-2xl font-bold">Movie not found</h2>
            <p className="mt-2 text-zinc-400">No details found for ID: {slug}</p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-medium transition hover:bg-red-500"
            >
              <FiArrowLeft />
              Back to home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <Link
          href={`/search/${encodeURIComponent(movie["#TITLE"])}`}
          className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <FiArrowLeft />
          Back to results
        </Link>

        <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/50">
          <div className="grid gap-0 lg:grid-cols-[320px_1fr]">
            <div className="relative bg-zinc-800 lg:min-h-[480px]">
              <img
                className="h-full w-full object-cover"
                src={movie["#IMG_POSTER"]}
                alt={movie["#TITLE"]}
              />
            </div>

            <div className="flex flex-col justify-center p-8 md:p-10">
              <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-sm font-medium text-amber-300">
                <FiStar />
                IMDB Rank #{movie["#RANK"]}
              </span>

              <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">
                {movie["#TITLE"]}
              </h1>

              {movie["#AKA"] && movie["#AKA"] !== movie["#TITLE"] && (
                <p className="mt-2 text-lg text-zinc-400">Also known as: {movie["#AKA"]}</p>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Release Year</p>
                  <p className="mt-1 text-lg font-semibold">{movie["#YEAR"]}</p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
                  <p className="text-xs uppercase tracking-wider text-zinc-500">IMDB ID</p>
                  <p className="mt-1 text-lg font-semibold">{movie["#IMDB_ID"]}</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
                <p className="text-xs uppercase tracking-wider text-zinc-500">Cast</p>
                <p className="mt-2 leading-relaxed text-zinc-300">{movie["#ACTORS"]}</p>
              </div>

              <a
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-500"
                href={movie["#IMDB_URL"]}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on IMDB
                <FiExternalLink />
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
