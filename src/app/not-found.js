import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 py-16">
      <section className="w-full max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">
          404 error
        </p>
        <h1 className="mt-4 text-5xl font-bold text-gray-950 sm:text-7xl">
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600">
          The page you are looking for does not exist or has been moved.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="w-full rounded bg-black px-6 py-3 text-center font-medium text-white sm:w-auto"
          >
            Go Home
          </Link>
          <Link
            href="/product"
            className="w-full rounded border border-gray-300 px-6 py-3 text-center font-medium text-gray-950 sm:w-auto"
          >
            View Products
          </Link>
        </div>
      </section>
    </main>
  );
}