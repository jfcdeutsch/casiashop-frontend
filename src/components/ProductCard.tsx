type Props = {
  name: string;
  price: string;
  image?: string | null;
};

export default function ProductCard({ name, price, image }: Props) {
  return (
    <li className="rounded-lg border bg-white p-3 shadow-sm transition hover:shadow-md">
      {image ? (
        <img
          src={image}
          alt={name}
          className="aspect-square w-full rounded-md object-cover"
        />
      ) : (
        <div className="aspect-square w-full rounded-md bg-gray-100" />
      )}
      <h3 className="mt-3 line-clamp-2 text-sm font-medium">{name}</h3>
      <div className="mt-1 text-base font-semibold">{price}</div>
      <button className="mt-3 w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800">
        Agregar al carrito
      </button>
    </li>
  );
}