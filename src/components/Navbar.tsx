export default function Navbar() {
  return (
    <header className="bg-slate-900 text-white">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <a href="/" className="font-semibold tracking-tight">
          CasiaShop
        </a>
        <nav className="flex items-center gap-6 text-sm">
          <a className="opacity-90 hover:opacity-100" href="#">Productos</a>
          <a className="opacity-90 hover:opacity-100" href="#">Ofertas</a>
          <a className="opacity-90 hover:opacity-100" href="#">Contacto</a>
        </nav>
      </div>
    </header>
  );
}