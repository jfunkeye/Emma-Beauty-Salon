import { useState } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

export default function Styles() {
  // Dynamically import images
  const images = import.meta.glob("../assets/styles/*.{jpg,jpeg,png}", {
    eager: true,
    query: "?url",
    import: "default",
  });

  // Dynamically import videos
  const videos = import.meta.glob("../assets/styles/*.{mp4,webm}", {
    eager: true,
    query: "?url",
    import: "default",
  });

  // Combine media into one array
  const styles = [
    ...Object.values(images).map((src, idx) => ({ id: idx, type: "image", src, name: `Style ${idx + 1}` })),
    ...Object.values(videos).map((src, idx) => ({ id: idx + 100, type: "video", src, name: `Style ${idx + 1}` })),
  ];

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState(null);

  const openModal = (item) => {
    setSelectedStyle(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setSelectedStyle(null);
    setModalOpen(false);
  };

  return (
    <section id="styles" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="font-display text-4xl mb-4">Our Hairstyles</h3>
          <p className="text-gray-500">Explore the variety of hair styles we can create for you</p>
        </div>

        {/* Grid of styles */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
          {styles.map((item) => (
            <div
              key={item.id}
              className="relative rounded-xl overflow-hidden cursor-pointer group"
              onClick={() => openModal(item)}
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt={item.name}
                  className="w-full h-64 object-contain group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <video
                  src={item.src}
                  muted
                  playsInline
                  autoPlay
                  loop
                  className="w-full h-64 object-contain group-hover:scale-105 transition-transform duration-300"
                />
              )}

              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white font-semibold">{item.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Preview */}
      <Modal
        isOpen={modalOpen}
        onRequestClose={closeModal}
        className="fixed inset-0 flex items-center justify-center bg-black/80 p-4"
        overlayClassName="fixed inset-0 bg-black/80"
      >
        <button
          onClick={closeModal}
          className="absolute top-5 right-5 text-white text-3xl font-bold z-50"
        >
          &times;
        </button>
        <div className="max-w-6xl max-h-[90vh] mx-auto">
          {selectedStyle && selectedStyle.type === "image" ? (
            <img
              src={selectedStyle.src}
              alt={selectedStyle.name}
              className="w-full h-auto object-contain rounded-xl"
            />
          ) : selectedStyle ? (
            <video
              src={selectedStyle.src}
              controls
              autoPlay
              className="w-full h-auto object-contain rounded-xl"
            />
          ) : null}
        </div>
      </Modal>
    </section>
  );
}