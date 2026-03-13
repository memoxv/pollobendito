export default function Footer() {
  return (
    <footer id="sucursales" className="bg-foreground text-white pt-20 pb-28 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-4 gap-12">
        <div className="col-span-2 space-y-6">
          <h2 className="text-4xl font-display text-primary">Bendito Pollo</h2>
          <p className="text-gray-400 max-w-sm">
            Nacimos con la misión de llevar el mejor sabor casero a cada hogar, bendiciendo cada comida con frescura y calidad.
          </p>
          <div className="flex space-x-4">
            {/* Social Icons Placeholders */}
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
              f
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
              ig
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-xl font-bold uppercase tracking-wider text-primary">Sucursal Central</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start space-x-3">
              <span>📍</span>
              <span>Av. del Sabor 123, Ciudad del Pollo</span>
            </li>
            <li className="flex items-start space-x-3">
              <span>📞</span>
              <span>+1 800-BENDITO</span>
            </li>
            <li className="flex items-start space-x-3">
              <span>⏰</span>
              <span>Lun - Dom: 11:00 AM - 10:00 PM</span>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-xl font-bold uppercase tracking-wider text-primary">Navegación</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#menu" className="hover:text-white transition-colors">Menú</a></li>
            <li><a href="#nosotros" className="hover:text-white transition-colors">Nosotros</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Bendito Pollo. Todos los derechos reservados.
      </div>
    </footer>
  );
}
