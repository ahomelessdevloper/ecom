import Image from "next/image";
import Link from "next/link";
import { FaMeteor, FaRocket, FaSatellite } from "react-icons/fa";

const values = [
  {
    title: "Curious by design",
    description:
      "Every product and service is shaped to make space feel easier to explore, teach, collect, and enjoy.",
    icon: FaMeteor,
  },
  {
    title: "Built for launch",
    description:
      "We focus on practical details, clean presentation, and dependable experiences from idea to delivery.",
    icon: FaRocket,
  },
  {
    title: "Connected to wonder",
    description:
      "Our catalog and services bring mission-control energy to classrooms, events, stores, and everyday spaces.",
    icon: FaSatellite,
  },
];

const stats = [
  { label: "Product ideas", value: "40+" },
  { label: "Service tracks", value: "3" },
  { label: "Space focus", value: "100%" },
];

export default function AboutUs() {
  return (
    <main className="bg-white">
      <section className="bg-gray-950 px-4 py-16 text-white">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
              About SpaceShip
            </p>
            <h1 className="max-w-3xl text-4xl font-bold">
              We make space-inspired products and services feel close enough to
              use.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-300">
              SpaceShip is an ecommerce experience for people who love orbit,
              exploration, and clean mission-ready gear. We combine practical
              product listings with services for events, education, and custom
              space-themed projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/product"
                className="rounded bg-brand px-5 py-3 font-medium text-white"
              >
                View Products
              </Link>
              <Link
                href="/services"
                className="rounded border border-white/30 px-5 py-3 font-medium text-white hover:bg-white/10"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="rounded-lg border border-white/10 bg-white/5 p-8">
              <Image
                src="/spaceship-logo.svg"
                width={220}
                height={220}
                alt="SpaceShip logo"
                className="h-44 w-44 md:h-56 md:w-56"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1180px] grid-cols-1 gap-6 px-4 py-12 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-gray-200 bg-slate-50 p-6"
          >
            <p className="text-4xl font-bold text-gray-950">{stat.value}</p>
            <p className="mt-2 text-sm font-medium uppercase tracking-[0.16em] text-gray-500">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-[1180px] px-4 pb-14">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">
            Our Mission
          </p>
          <h2 className="text-3xl font-bold text-gray-950">
            Turn space curiosity into useful products and memorable projects.
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            Whether someone is shopping for a space-themed gift, building a STEM
            activity, or planning a launch-style event, SpaceShip keeps the
            experience organized, visual, and easy to act on.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.title}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded bg-sky-100 text-2xl text-sky-700">
                  <Icon aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-950">
                  {value.title}
                </h3>
                <p className="mt-3 leading-7 text-gray-600">
                  {value.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
