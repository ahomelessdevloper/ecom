import Image from "next/image";

export default function ProductCard({
  title = "Orbital Explorer Kit",
  description = "A compact space mission kit built for curious explorers and collectors.",
  image = "https://media.istockphoto.com/id/627778014/photo/international-space-station-orbiting-earth.webp?s=2048x2048&w=is&k=20&c=5MWL_NMkG83mblStVOStovnosp_Z0RYb9fG5wi8P5yM=",
  price = "$149",
}) {
  return (
    <figure className="h-full rounded-lg bg-white p-4 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <Image
        src={image}
        alt={title}
        width={500}
        height={500}
        className="h-56 w-full rounded-md object-cover"
      />
      <figcaption className="flex h-[190px] flex-col">
        <div className="flex items-start justify-between gap-3 py-3">
          <h3 className="text-2xl font-semibold text-gray-950">{title}</h3>
          <span className="rounded bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
            {price}
          </span>
        </div>
        <p className="text-sm leading-6 text-gray-600">{description}</p>
        <span className="mt-auto w-max rounded bg-brand px-4 py-2 text-white">
          Read More
        </span>
      </figcaption>
    </figure>
  );
}
