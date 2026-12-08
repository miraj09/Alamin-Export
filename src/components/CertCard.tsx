import Image from "next/image";

export default function CertCard({
  name,
  title,
  text,
  logo,
}: {
  name: string;
  title: string;
  text: string;
  logo: string;
}) {
  return (
    <article className="flex flex-col border-2 border-espresso bg-white p-6 text-center sm:p-8">
      <div className="flex h-36 items-center justify-center">
        <Image
          src={logo}
          alt={`${name} logo`}
          width={480}
          height={360}
          className="max-h-36 w-auto object-contain"
        />
      </div>
      <h3 className="mt-5 text-lg font-bold">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-espresso">{text}</p>
      {/* <Link
        href="/contact"
        className="mt-5 inline-block rounded-full border-[1.5px] border-forest px-4 py-2 text-[12px] font-extrabold tracking-wide text-forest uppercase transition-colors hover:text-ivory"
      >
        Request report
      </Link> */}
    </article>
  );
}
