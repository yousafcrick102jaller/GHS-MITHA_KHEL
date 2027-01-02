import { useState } from "react";
import "./BoardResult.css";

const years = ["2022", "2023", "2024", "2025", "2026"];
const positions = ["1st", "2nd", "3rd", "4th", "5th"];
const grades = ["A+", "A+", "A", "A", "B+"];
const marks = [1050, 1040, 1030, 1020, 1010];

const boardSections = years.map((year) =>
    positions.map((position, index) => ({
        year,
        position,
        name: String.fromCharCode(65 + index),
        fatherName: `Father ${index + 1}`,
        className: index < 3 ? "10th" : "9th",
        rollNo: String(index + 1),
        marks: marks[index],
        grade: grades[index],
    })),
);

function BoardResult() {
    const [selectedYear, setSelectedYear] = useState("All");
    const visibleSections =
        selectedYear === "All"
            ? boardSections
            : boardSections.filter((section) => section[0].year === selectedYear);

    return (
        <main className="board-result-page">
            <section className="board-result-container">
                <header className="board-result-header">
                    <h1>Board Result</h1>
                    <p>Board Result 2022 to 2026</p>
                </header>

                <div className="board-result-filter" aria-label="Filter board results by year">
                    {["All", ...years].map((year) => (
                        <button
                            type="button"
                            className={selectedYear === year ? "board-result-filter-active" : ""}
                            onClick={() => setSelectedYear(year)}
                            key={year}
                        >
                            {year}
                        </button>
                    ))}
                </div>

                <div className="board-result-sections">
                    {visibleSections.map((section) => (
                        <section
                            className="board-result-year-section"
                            aria-labelledby={`board-result-${section[0].year}`}
                            key={section[0].year}
                        >
                            <h2 id={`board-result-${section[0].year}`}>
                                Year {section[0].year} - Top 5 Students
                            </h2>
                            <div className="board-result-grid">
                                {section.map((student) => (
                                    <article
                                        className="board-result-card"
                                        key={`${student.year}-${student.position}`}
                                    >
                                        <span className="board-result-position">
                                            {student.position}
                                        </span>
                                        <dl>
                                            <div>
                                                <dt>Student Name</dt>
                                                <dd>{student.name}</dd>
                                            </div>
                                            <div>
                                                <dt>Father Name</dt>
                                                <dd>{student.fatherName}</dd>
                                            </div>
                                            <div>
                                                <dt>Class</dt>
                                                <dd>{student.className}</dd>
                                            </div>
                                            <div>
                                                <dt>Roll No</dt>
                                                <dd>{student.rollNo}</dd>
                                            </div>
                                            <div>
                                                <dt>Marks</dt>
                                                <dd>{student.marks}</dd>
                                            </div>
                                            <div>
                                                <dt>Grade</dt>
                                                <dd>{student.grade}</dd>
                                            </div>
                                            <div>
                                                <dt>Position</dt>
                                                <dd>{student.position}</dd>
                                            </div>
                                        </dl>
                                    </article>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </section>
        </main>
    );
}

export default BoardResult;
