import Link from "next/link";
import { FaRocket, FaSatelliteDish, FaUserAstronaut } from "react-icons/fa";

const services = [
  {
    title: "Mission Planning",
    description:
      "We help plan product launches, school demos, and space-themed campaigns with clear timelines and practical deliverables.",
    icon: FaRocket,
  },
  {
    title: "Space Tech Consulting",
    description:
      "Get support choosing astronomy tools, STEM kits, display products, and space content for your audience.",
    icon: FaSatelliteDish,
  },
  {
    title: "Custom Experiences",
    description:
      "Build workshops, event packs, and branded space merchandise for classrooms, stores, and community programs.",
    icon: FaUserAstronaut,
  },
];

export default function Services() {
  return (
    <main className="bg-white">
      <section className="bg-gray-950 px-4 py-16 text-white">
        <div className="mx-auto max-w-[1180px]">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
            What We Do
          </p>
          <h1 className="max-w-3xl text-4xl font-bold">Services</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-300">
            SpaceShip helps turn space ideas into useful products, learning
            experiences, and launch-ready campaigns.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1180px] grid-cols-1 gap-6 px-4 py-14 md:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              key={service.title}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded bg-sky-100 text-2xl text-sky-700">
                <Icon aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-950">
                {service.title}
              </h2>
              <p className="mt-3 leading-7 text-gray-600">
                {service.description}
              </p>
            </article>
          );
        })}
      </section>

      <section className="mx-auto max-w-[1180px] px-4 pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg bg-slate-100 p-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-950">
              Ready to plan your next space project?
            </h2>
            <p className="mt-2 text-gray-600">
              Explore our product catalog or contact the team for a custom
              service package.
            </p>
          </div>
          <Link
            href="/product"
            className="rounded bg-brand px-5 py-3 font-medium text-white"
          >
            View Products
          </Link>
        </div>
      </section>
    </main>
  );
}
