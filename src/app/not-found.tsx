import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-24 text-center lg:px-14">
      <p className="font-mono text-[13px] font-bold tracking-[0.24em] text-forest uppercase">
        404 · Page not found
      </p>
      <h1 className="mt-4 font-display text-5xl font-medium sm:text-6xl">
        This stitch dropped.
      </h1>
      <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-espresso">
        The page you are looking for is not on this site. The collections,
        process and dossier are all one tap away.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="button-hover-clear rounded-full bg-espresso px-7 py-3.5 text-sm font-extrabold text-ivory"
        >
          BACK HOME
        </Link>
        <Link
          href="/products"
          className="rounded-full border-2 border-espresso px-7 py-3.5 text-sm font-extrabold transition-colors hover:text-espresso"
        >
          VIEW PRODUCTS
        </Link>
      </div>
    </section>
  );
}
