import AccessGate from "./AccessGate";
import StudentInformation from "./StudentInformation";
import "../Pages/Result.css";

const resultPositionData = [
    { position: "1st", name: "First Position Holder", number: "1" },
    { position: "2nd", name: "Second Position Holder", number: "2" },
    { position: "3rd", name: "Third Position Holder", number: "3" },
];

const resultBoardSections = [
    { year: "2022", cards: resultPositionData.slice(0, 1) },
    { year: "2023", cards: resultPositionData.slice(0, 1) },
    { year: "2024", cards: resultPositionData },
    { year: "2025", cards: resultPositionData },
    { year: "2026", cards: resultPositionData },
];

function Result() {
    return (
        <AccessGate>
            <main className="result-page">
                <section className="result-container">
                    <header className="result-header">
                        <p className="result-eyebrow">GHS Mitha Khel</p>
                        <h1 className="result-heading">Board Results</h1>
                        <p className="result-subheading">
                            Outstanding achievements from our 10th class students only.
                        </p>
                    </header>
                    <div className="result-board-sections">
                        {resultBoardSections.map((section) => (
                            <section
                                className="result-board-section"
                                aria-labelledby={`result-board-${section.year}`}
                                key={section.year}
                            >
                                <h2
                                    className="result-section-heading result-board-heading"
                                    id={`result-board-${section.year}`}
                                >
                                    Board Result {section.year} - Class 10th
                                </h2>
                                <div
                                    className={`result-top-grid ${section.cards.length === 1 ? "result-top-grid-single" : ""}`}
                                >
                                    {section.cards.map((student) => (
                                        <article
                                            className="result-position-card"
                                            key={`${section.year}-${student.position}`}
                                        >
                                            <span className="result-position">{student.position}</span>
                                            <div className="result-position-avatar" aria-hidden="true">
                                                {student.number}
                                            </div>
                                            <h3 className="result-position-name">{student.name}</h3>
                                            <dl className="result-position-details">
                                                <div className="result-position-detail">
                                                    <dt>Father Name</dt><dd>Father Name</dd>
                                                </div>
                                                <div className="result-position-detail">
                                                    <dt>Class</dt><dd>10th</dd>
                                                </div>
                                                <div className="result-position-detail">
                                                    <dt>Roll No</dt><dd>000000</dd>
                                                </div>
                                                <div className="result-position-detail">
                                                    <dt>Marks</dt><dd>1050 / 1100</dd>
                                                </div>
                                            </dl>
                                        </article>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                    <StudentInformation />
                </section>
            </main>
        </AccessGate>
    );
}

export default Result;
