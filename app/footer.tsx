export default function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-6xl px-6 py-8 text-center">
        <p className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} MovieHub. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
