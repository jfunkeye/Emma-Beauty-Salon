

export default function Header({ mobileMenuOpen, setMobileMenuOpen, activeSection }) {
  const links = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "shop", label: "Shop" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="fixed w-full bg-white/70 backdrop-blur-lg shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="font-display text-2xl text-brand tracking-tight">
          Emma Beauty Salon
        </h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-10 font-medium">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`hover:text-brand transition ${
                activeSection === link.id ? "text-brand font-semibold" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="https://wa.me/2348028749394"
           className="hidden md:inline-block bg-black text-white px-6 py-2 rounded-full hover:bg-brand transition">
           Book Now
        </a>

        {/* Hamburger */}
        <button
          className="md:hidden text-2xl font-bold focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-white shadow-md">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`block px-6 py-4 border-b hover:bg-gray-50 ${
                activeSection === link.id ? "text-brand font-semibold" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="https://wa.me/2348028749394"
             className="block px-6 py-4 bg-brand text-white text-center rounded-b hover:bg-black">
            Book Now
          </a>
        </nav>
      )}
    </header>
  );
}