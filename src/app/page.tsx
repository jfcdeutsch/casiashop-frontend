import ProductCard from "@/components/ProductCard";

const mock = [
  { name: "Laptop demo", price: "$1,000.00", image: null },
  { name: "Router demo", price: "$200.00", image: null },
  { name: "Cámara IP demo", price: "$120.00", image: null },
  { name: "SSD NVMe 1TB demo", price: "$89.00", image: null },
];

export default async function Home() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Productos</h1>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {mock.map((p, i) => (
          <ProductCard key={i} name={p.name} price={p.price} image={p.image} />
        ))}
      </ul>
    </>
  );
}