import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-secondary/10 to-transparent">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 relative z-10 text-center md:text-left">
          <div className="inline-block bg-primary/10 text-primary border border-primary/20 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase">
            Sabor Casero, Entrega Rápida
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-foreground leading-[0.9] drop-shadow-sm">
            El Pollo que <span className="text-primary italic underline decoration-secondary">Bendice</span> tu Hambre
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-lg mx-auto md:mx-0">
            Crujiente por fuera, jugoso por dentro. Nuestra receta secreta traída directamente a tu mesa en tiempo récord.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
            <button className="w-full sm:w-auto bg-primary hover:bg-accent text-white text-xl font-bold py-5 px-10 rounded-2xl shadow-xl shadow-primary/30 transform transition hover:-translate-y-1 active:scale-95">
              Pedir a Domicilio
            </button>
            <button className="w-full sm:w-auto border-2 border-gray-200 hover:border-primary/50 text-foreground text-xl font-bold py-5 px-10 rounded-2xl transition-all">
              Ver Menú
            </button>
          </div>
          <div className="flex items-center justify-center md:justify-start space-x-4 pt-4 text-sm text-gray-500 font-medium">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <div className="w-full h-full bg-primary/20" />
                </div>
              ))}
            </div>
            <span>+1,000 pedidos hoy</span>
          </div>
        </div>
        
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
          <div className="relative transform hover:scale-105 transition-transform duration-700">
            <Image 
              src="/images/hero_roasted_chicken_png_1773441490644.png" 
              alt="Pollo Asado Bendito" 
              width={800} 
              height={800} 
              className="w-full h-auto drop-shadow-2xl"
              priority
            />
          </div>
          {/* Floating elements */}
          <div className="absolute top-10 right-0 bg-white p-4 rounded-2xl shadow-xl animate-bounce-slow">
            <span className="text-2xl">🔥</span>
            <div className="mt-1 font-bold text-xs uppercase text-gray-400">Recién Salido</div>
          </div>
          <div className="absolute bottom-10 left-0 bg-white p-4 rounded-2xl shadow-xl animate-bounce-slower">
            <span className="text-red-500 font-bold">#1 Ventas</span>
            <div className="mt-1 font-bold text-xs uppercase text-gray-400">En tu Zona</div>
          </div>
        </div>
      </div>
    </section>
  );
}
