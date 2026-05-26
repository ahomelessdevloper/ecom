import React from "react";
import ProductCard from "../common/ProductCard";

export default function LatestProduct() {
  return (
    <section className="bg-lime-50 py-10">
      <h2 className="text-3xl font-bold text-center">Latest Product</h2>

      <div className="mx-auto mt-10 grid max-w-[1280px] grid-cols-1 gap-6 px-4 md:grid-cols-2 lg:grid-cols-4">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </section>
  );
}
