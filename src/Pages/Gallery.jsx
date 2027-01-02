import { useEffect, useState } from "react";
import "./Gallery.css";

const galleryPhotos = [
    { path: "/facility/CAmeras-systems.jpg", fileName: "Camera system.jpg" },
    { path: "/facility/Comput-lab.jpg", fileName: "Computer Lab.jpg" },
    { path: "/facility/Our-school-flag.jpg", fileName: "Our School Flag.jpg" },
    { path: "/facility/playground.jpg", fileName: "Playground.jpg" },
    { path: "/facility/School-office.jpg", fileName: "School Office.jpg" },
    { path: "/facility/Scie-lab.jpg", fileName: "Science Lab.jpg" },
    { path: "/facility/Science-lab.jpg", fileName: "Science Lab.jpg" },
    { path: "/info/FB_IMG_1798705253648.jpg", fileName: "Checking Show" },
    { path: "/info/FB_IMG_1798705258661.jpg", fileName: "Classes Assessments" },
    { path: "/info/FB_IMG_1798705567601.jpg", fileName: "Laboratory Experiments" },
    { path: "/info/FB_IMG_1798705708323.jpg", fileName: "Solar Plant Installation" },
    { path: "/info/FB_IMG_1798706289909.jpg", fileName: "School Reporter" },
    { path: "/info/G_H_S LOGO.jpg", fileName: "G_H_S LOGO 1" },
    { path: "/info/G_H_S_LOGO.jpg", fileName: "G_H_S_LOGO 2" },
    { path: "/info/Hero-photo-1.jpg", fileName: "Inter Degree Display" },
    { path: "/info/Hero-photo-2.jpg", fileName: "School Admission Party" },
    { path: "/info/Hero-photo-3.jpg", fileName: "Book And Result Incharge" },
    { path: "/info/IMG-20261231-WA0159.jpg", fileName: "Educational G_H_S Logo" },
    { path: "/info/IMG-20261231-WA2484.jpg", fileName: "Educational Symbol Of G H S" },
    { path: "/info/School-Building.jpg", fileName: "2026 Result Party Programme" },
    { path: "/Seniors/chemistry.jpg", fileName: "Chemistry Senior SST Teacher (MR. Mer Saeed Khan)" },
    { path: "/Seniors/computer.jpg", fileName: "Computer Science Senior Teacher (Muhammad Yaseen)" },
    { path: "/Seniors/islamiyat.jpg", fileName: "Islamiyat Senior SST Teacher (Sadeeq Ur Rehman)" },
    { path: "/Seniors/maths.jpg", fileName: "Mathemathics SST Teacher (Jamal Shareef)" },
    { path: "/Seniors/physics.jpg", fileName: "Physics SST Teacher (Rashid Zaman ... Vice Principal)" },
    { path: "/Seniors/Principal.jpg", fileName: "Principal (Abdul Wahab  Eng)" },
    { path: "/Seniors/Vice.jpg", fileName: "Vice Principal (Rashid Zaman)" },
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