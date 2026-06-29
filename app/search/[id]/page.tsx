import Header from "../../header";
import Footer from "../../footer";
import Link from "next/link";
import { Movies, type MovieItem } from "@/services/api";
import { FiArrowLeft, FiStar } from "react-icons/fi";

type MoviePageProps = {
  params: Promise<{ id: string }>;
};

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const searchQuery = decodeURIComponent(id);
  const data = await Movies(searchQuery);

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <FiArrowLeft />
          Back to home
        </Link>

        <div className="mb-8">
          <p className="text-sm uppercase tracking-widest text-red-400">Search results</p>
          <h1 className="mt-1 text-3xl font-bold md:text-4xl">
            Results for &quot;{searchQuery}&quot;
          </h1>
          <p className="mt-2 text-zinc-400">
            {data.description.length} movie{data.description.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {data.description.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/50 p-12 text-center">
            <p className="text-lg text-zinc-300">No movies found.</p>
            <p className="mt-2 text-zinc-500">Try a different title or check the spelling.</p>
            <Link
              href="/"
              className="mt-6 inline-block rounded-xl bg-red-600 px-6 py-3 font-medium text-white transition hover:bg-red-500"
            >
              Search again
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.description.map((elem: MovieItem) => (
              <Link
                key={elem["#IMDB_ID"]}
                href={`/movie/${elem["#IMDB_ID"]}`}
                className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition hover:-translate-y-1 hover:border-zinc-700 hover:shadow-xl hover:shadow-black/40"
              >
                <div className="relative aspect-[2/3] overflow-hidden bg-zinc-800">
                  <img
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    src={elem["#IMG_POSTER"]}
                    alt={elem["#TITLE"]}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-amber-300">
                      <FiStar className="h-3 w-3" />
                      Rank #{elem["#RANK"]}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="line-clamp-2 text-lg font-semibold text-white group-hover:text-red-300">
                    {elem["#TITLE"]}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">{elem["#YEAR"]}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-zinc-500">{elem["#ACTORS"]}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
