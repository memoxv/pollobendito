import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 drop-shadow-sm">
          <span className="text-2xl md:text-3xl font-display text-primary">Bendito Pollo</span>
          <div className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider -rotate-3">
            Sticker Style
          </div>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8 font-medium">
          <Link href="#menu" className="hover:text-primary transition-colors">Menú</Link>
          <Link href="#nosotros" className="hover:text-primary transition-colors">Nosotros</Link>
          <Link href="#sucursales" className="hover:text-primary transition-colors">Sucursales</Link>
        </div>

        <button className="bg-primary hover:bg-accent text-white font-bold py-2.5 px-6 rounded-full shadow-lg shadow-primary/20 transition-all active:scale-95 text-sm md:text-base">
          Pide Ya
        </button>
      </div>
    </nav>
  );
}
