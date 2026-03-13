export default function ValueProp() {
  const props = [
    {
      title: "Receta Secreta Casera",
      description: "Especias seleccionadas y un proceso marinado de 24 horas que nos hace únicos.",
      icon: "🍗",
      color: "bg-orange-100"
    },
    {
      title: "Ingredientes 100% Frescos",
      description: "Pollo de granja y vegetales del día. Sin procesos industriales, calidad pura.",
      icon: "🥦",
      color: "bg-green-100"
    },
    {
      title: "Entrega Súper Rápida",
      description: "Desde nuestra cocina a tu puerta en menos de 30 minutos. Caliente y listo.",
      icon: "⏱️",
      color: "bg-yellow-100"
    }
  ];

  return (
    <section id="nosotros" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {props.map((prop, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4 p-8 bg-white rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
              <div className={`${prop.color} w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-inner`}>
                {prop.icon}
              </div>
              <h3 className="text-2xl font-display text-foreground">{prop.title}</h3>
              <p className="text-gray-500 leading-relaxed">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
