import ProductCard from "../components/common/ProductCard";
import Link from "next/link";

const products = [
  {
    id: 1,
    title: "Orbital Explorer Kit",
    description: "Mission-ready gear for learning about satellites, orbit paths, and deep-space navigation.",
    price: "$149",
  },
  {
    id: 2,
    title: "Zero Gravity Backpack",
    description: "A lightweight everyday pack with space-inspired storage, clips, and weather protection.",
    price: "$89",
  },
  {
    id: 3,
    title: "Moon Rover Model",
    description: "A detailed rover collectible with display-ready parts for space fans and builders.",
    price: "$119",
  },
  {
    id: 4,
    title: "Astronaut Helmet Lamp",
    description: "A soft-glow desk lamp shaped for bedrooms, workspaces, and launch-day setups.",
    price: "$69",
  },
  {
    id: 5,
    title: "ISS Poster Pack",
    description: "High-resolution orbital artwork for classrooms, studios, and home galleries.",
    price: "$39",
  },
  {
    id: 6,
    title: "Rocket Launch Hoodie",
    description: "Comfortable fleece with a clean mission patch design and durable everyday stitching.",
    price: "$79",
  },
];

export default function Product() {
  return (
    <main className="bg-slate-50">
      <section className="mx-auto max-w-[1320px] px-4 py-12">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">
            SpaceShip Store
          </p>
          <h1 className="text-4xl font-bold text-gray-950">Products</h1>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Shop space-inspired products made for students, collectors, and
            anyone who likes their everyday gear with a mission-control mood.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`}>
              <ProductCard {...product} />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
