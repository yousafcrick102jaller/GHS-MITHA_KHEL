import { useEffect, useState } from "react";
import "./Gallery.css";

const galleryPhotos = [
    { path: "/facility/CAmeras-systems.jpg", fileName: "CAmeras-systems.jpg" },
    { path: "/facility/Comput-lab.jpg", fileName: "Comput-lab.jpg" },
    { path: "/facility/Our-school-flag.jpg", fileName: "Our-school-flag.jpg" },
    { path: "/facility/playground.jpg", fileName: "playground.jpg" },
    { path: "/facility/School-office.jpg", fileName: "School-office.jpg" },
    { path: "/facility/Scie-lab.jpg", fileName: "Scie-lab.jpg" },
    { path: "/facility/Science-lab.jpg", fileName: "Science-lab.jpg" },
    { path: "/info/FB_IMG_1798705253648.jpg", fileName: "FB_IMG_1798705253648.jpg" },
    { path: "/info/FB_IMG_1798705258661.jpg", fileName: "FB_IMG_1798705258661.jpg" },
    { path: "/info/FB_IMG_1798705567601.jpg", fileName: "FB_IMG_1798705567601.jpg" },
    { path: "/info/FB_IMG_1798705708323.jpg", fileName: "FB_IMG_1798705708323.jpg" },
    { path: "/info/FB_IMG_1798706194047.jpg", fileName: "FB_IMG_1798706194047.jpg" },
    { path: "/info/FB_IMG_1798706289909.jpg", fileName: "FB_IMG_1798706289909.jpg" },
    { path: "/info/G_H_S LOGO.jpg", fileName: "G_H_S LOGO.jpg" },
    { path: "/info/G_H_S_LOGO.jpg", fileName: "G_H_S_LOGO.jpg" },
    { path: "/info/Hero-photo-1.jpg", fileName: "Hero-photo-1.jpg" },
    { path: "/info/Hero-photo-2.jpg", fileName: "Hero-photo-2.jpg" },
    { path: "/info/Hero-photo-3.jpg", fileName: "Hero-photo-3.jpg" },
    { path: "/info/IMG-20261231-WA0159.jpg", fileName: "IMG-20261231-WA0159.jpg" },
    { path: "/info/IMG-20261231-WA2484.jpg", fileName: "IMG-20261231-WA2484.jpg" },
    { path: "/info/School-Building.jpg", fileName: "School-Building.jpg" },
    { path: "/info/Vice principal.jpg", fileName: "Vice principal.jpg" },
    { path: "/Seniors/biology.jpg", fileName: "biology.jpg" },
    { path: "/Seniors/chemistry.jpg", fileName: "chemistry.jpg" },
    { path: "/Seniors/computer.jpg", fileName: "computer.jpg" },
    { path: "/Seniors/islamiyat.jpg", fileName: "islamiyat.jpg" },
    { path: "/Seniors/maths.jpg", fileName: "maths.jpg" },
    { path: "/Seniors/physics.jpg", fileName: "physics.jpg" },
    { path: "/Seniors/Principal.jpg", fileName: "Principal.jpg" },
    { path: "/Seniors/Vice.jpg", fileName: "Vice.jpg" },
];

function captionFromFileName(fileName) {
    const nameWithoutExtension = fileName.replace(/\.[^.]+$/, "");
    return nameWithoutExtension
        .replace(/[_-]+/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function Gallery() {
    const [selectedIndex, setSelectedIndex] = useState(null);

    const closeModal = () => setSelectedIndex(null);
    const showPrevious = () =>
        setSelectedIndex((current) =>
            current === null
                ? null
                : (current - 1 + galleryPhotos.length) % galleryPhotos.length,
        );
    const showNext = () =>
        setSelectedIndex((current) =>
            current === null ? null : (current + 1) % galleryPhotos.length,
        );

    useEffect(() => {
        if (selectedIndex === null) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") closeModal();
            if (event.key === "ArrowLeft") showPrevious();
            if (event.key === "ArrowRight") showNext();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [selectedIndex]);

    const selectedPhoto =
        selectedIndex === null ? null : galleryPhotos[selectedIndex];

    return (
        <main className="gallery-page">
            <h1 className="gallery-heading">School Gallery</h1>

            <section className="gallery-grid" aria-label="School gallery photos">
                {galleryPhotos.map((photo, index) => {
                    const caption = captionFromFileName(photo.fileName);
                    return (
                        <article className="gallery-card" key={photo.path}>
                            <button
                                className="gallery-card-button"
                                type="button"
                                aria-label={`Open ${caption}`}
                                onClick={() => setSelectedIndex(index)}
                            >
                                <img
                                    className="gallery-photo"
                                    src={photo.path}
                                    alt={caption}
                                    loading="lazy"
                                />
                                <span className="gallery-caption">{caption}</span>
                            </button>
                        </article>
                    );
                })}
            </section>

            {selectedPhoto && (
                <div
                    className="gallery-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Large gallery photo"
                    onClick={closeModal}
                >
                    <div
                        className="gallery-modal-content"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            className="gallery-modal-close"
                            type="button"
                            aria-label="Close photo"
                            onClick={closeModal}
                        >
                            ×
                        </button>
                        <img
                            className="gallery-modal-photo"
                            src={selectedPhoto.path}
                            alt={captionFromFileName(selectedPhoto.fileName)}
                        />
                        <div className="gallery-modal-actions">
                            <button
                                className="gallery-modal-nav"
                                type="button"
                                aria-label="Previous photo"
                                onClick={showPrevious}
                            >
                                ‹
                            </button>
                            <span className="gallery-modal-caption">
                                {captionFromFileName(selectedPhoto.fileName)}
                            </span>
                            <button
                                className="gallery-modal-nav"
                                type="button"
                                aria-label="Next photo"
                                onClick={showNext}
                            >
                                ›
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
export default Gallery;