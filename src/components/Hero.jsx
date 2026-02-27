export default function Hero() {
  return (
    <section id="home" className="h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e')" }}>
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative text-center text-white max-w-3xl px-6">
        <h2 className="font-display text-5xl md:text-7xl leading-tight mb-6">
          Refined Beauty.<br />Elevated Confidence.
        </h2>
        <p className="text-lg text-gray-200 mb-8">
          A modern luxury beauty salon in Port Harcourt delivering flawless hair,
          premium styling and exceptional experience.
        </p>
        <a href="https://wa.me/2348028749394"
          className="bg-brand hover:bg-white hover:text-black transition px-8 py-4 rounded-full text-lg font-medium">
          Book Appointment
        </a>
      </div>
    </section>
  );
}