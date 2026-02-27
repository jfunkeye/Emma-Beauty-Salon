import { useState } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

export default function Gallery() {
  const images = import.meta.glob("../assets/images/*.{jpg,jpeg,png}", {
    eager: true,
    query: "?url",
    import: "default",
  });

  const videos = import.meta.glob("../assets/videos/*.{mp4,webm}", {
    eager: true,
    query: "?url",
    import: "default",
  });

  const media = [
    ...Object.values(images).map((src) => ({ type: "image", src })),
    ...Object.values(videos).map((src) => ({ type: "video", src })),
  ];

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState(null);

  const openModal = (item) => {
    setSelectedMedia(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setSelectedMedia(null);
    setModalOpen(false);
  };

  return (
    <section id="gallery" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="font-display text-4xl mb-4">Our Work</h3>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {media.map((item, idx) => (
            <div
              key={idx}
              className="cursor-pointer rounded-xl overflow-hidden"
              onClick={() => openModal(item)}
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  loading="lazy"
                  className="w-full h-auto object-contain hover:scale-105 transition-transform duration-300"
                  alt={`Gallery ${idx + 1}`}
                />
              ) : (
                <video
                  src={item.src}
                  muted
                  playsInline
                  autoPlay
                  loop
                  className="w-full h-auto object-contain hover:scale-105 transition-transform duration-300"
                />
              )}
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
          {selectedMedia && selectedMedia.type === "image" ? (
            <img
              src={selectedMedia.src}
              className="w-full h-auto object-contain rounded-xl"
              alt="Preview"
            />
          ) : selectedMedia ? (
            <video
              src={selectedMedia.src}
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