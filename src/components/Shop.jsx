export default function Shop() {
  const products = [
    {
      name: "Premium Relaxer Kit",
      price: "₦18,000",
      img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
    },
    {
      name: "HD Lace Closure",
      price: "₦35,000",
      img: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da",
    },
    {
      name: "Brazilian Weavon",
      price: "₦95,000",
      img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6",
    },
    {
      name: "Tinting Color Set",
      price: "₦25,000",
      img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb",
    },
  ];

  return (
    <section id="shop" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="font-display text-4xl mb-4">Professional Products</h3>
          <p className="text-gray-500">Available for purchase via WhatsApp</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <div key={idx} className="text-center">
              <img src={product.img} loading="lazy"
                   className="rounded-xl mb-4 h-64 w-full object-cover" />
              <h4 className="font-medium">{product.name}</h4>
              <p className="text-brand font-semibold mb-3">{product.price}</p>
              <a
                href={`https://wa.me/2348028749394?text=Hi!%20I%20want%20to%20buy%20the%20${encodeURIComponent(product.name)}`}
                className="bg-black text-white px-6 py-2 rounded-full hover:bg-brand transition"
              >
                Buy Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}