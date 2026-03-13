export default function Reviews() {
  const reviews = [
    {
      name: "Andrés García",
      text: "El pollo asado tiene un sabor increíble, realmente se nota lo casero. ¡Llegó volando!",
      rating: 5,
      avatar: "AG"
    },
    {
      name: "Lucía Méndez",
      text: "Las alitas son mi perdición. La salsa buffalo está en su punto justo de picantito.",
      rating: 5,
      avatar: "LM"
    },
    {
      name: "familia Rodríguez",
      text: "Pedimos el Combo Familiar casi cada domingo. Calidad constante y muy buena atención.",
      rating: 5,
      avatar: "FR"
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl text-foreground">Reseñas que Alimentan el Alma</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="flex-1 bg-card rounded-[2rem] p-8 border border-gray-100 relative">
              <div className="flex text-yellow-500 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                  </svg>
                ))}
              </div>
              <p className="text-lg text-gray-600 mb-8 italic">"{review.text}"</p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                  {review.avatar}
                </div>
                <div className="font-bold text-foreground">{review.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
