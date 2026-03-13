import Image from 'next/image';

const MENU_ITEMS = [
  {
    id: 1,
    name: "Combo Familiar XL",
    description: "Pollo entero + Papas Grandes + Ensalada + Refresco 2L",
    price: "$24.99",
    image: "/images/family_combo_png_1773441547221.png",
    tag: "Ahorro"
  },
  {
    id: 2,
    name: "Cubeta Crujiente",
    description: "12 piezas de pollo frito con nuestra receta secreta.",
    price: "$18.50",
    image: "/images/crispy_fried_chicken_png_1773441506854.png",
    tag: "Popular"
  },
  {
    id: 3,
    name: "Alitas Benditas",
    description: "10 alitas bañadas en salsa Buffalo o BBQ con aderezo.",
    price: "$12.99",
    image: "/images/buffalo_wings_png_1773441520987.png",
    tag: "Favorito"
  },
  {
    id: 4,
    name: "Papas de Oro",
    description: "Crocantes, calientes y con el toque justo de sal.",
    price: "$4.50",
    image: "/images/crispy_fries_png_1773441535282.png",
  }
];

export default function MenuGrid() {
  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl text-foreground">Combos Estrella</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Nuestros platos más pedidos han sido bendecidos con el sabor que te encanta.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="group flex flex-col bg-card rounded-[2.5rem] p-6 transition-all hover:bg-white hover:shadow-2xl hover:shadow-primary/10 border border-transparent hover:border-primary/20 relative">
              {item.tag && (
                <span className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase z-10">
                  {item.tag}
                </span>
              )}
              <div className="aspect-square relative mb-6 overflow-hidden rounded-[2rem]">
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex-grow space-y-2">
                <h3 className="text-2xl text-foreground">{item.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-2xl font-bold text-primary font-sans">{item.price}</span>
                <button className="bg-foreground text-white p-3 rounded-2xl hover:bg-primary transition-colors transform active:scale-95 group-hover:shadow-lg shadow-black/5">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
