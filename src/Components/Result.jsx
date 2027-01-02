import { useMemo, useState } from "react";
import "./result.css";

function makeName(index) {
    const repeatCount = Math.floor((index - 1) / 26) + 1;
    const letterIndex = (index - 1) % 26;
    return String.fromCharCode(65 + letterIndex).repeat(repeatCount);
}

function makeStudents(className) {
    return Array.from({ length: 125 }, (_, index) => ({
        studentName: makeName(index + 1),
        fatherName: `Father ${((index + 1) % 6) || 6}`,
        className,
        rollNo: index + 1,
    }));
}

const students = [
    ...makeStudents("9th"),
    ...makeStudents("10th"),
];

function Result() {
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");

    const filteredStudents = useMemo(() => {
        const query = search.trim().toLowerCase();

        return students
            .filter((student) => {
                const matchesClass =
                    filter === "All" || student.className === filter;
                const matchesSearch =
                    !query ||
                    String(student.rollNo).includes(query) ||
                    student.studentName.toLowerCase().includes(query);
                return matchesClass && matchesSearch;
            })
            .sort((first, second) => {
                if (first.rollNo !== second.rollNo) {
                    return first.rollNo - second.rollNo;
                }
                return first.className === "9th" ? -1 : 1;
            });
    }, [filter, search]);

    return (
        <section className="student-information" aria-labelledby="student-information-heading">
            <header className="student-information-header">
                <h2 className="student-information-heading" id="student-information-heading">
                    Students Information
                </h2>
                <p className="student-information-eyebrow">Student Information Search</p>
                <p className="student-information-line">
                    Search by: Roll Number, Name, Class
                </p>
            </header>

            <div className="student-information-controls">
                <label className="student-information-search">
                    <span>Search by roll number or name</span>
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by roll number or name"
                    />
                </label>

                <div className="student-information-filters" aria-label="Filter by class">
                    {[
                        ["All", "All Students"],
                        ["9th", "Class 9th"],
                        ["10th", "Class 10th"],
                    ].map(([value, label]) => (
                        <button
                            type="button"
                            key={value}
                            className={filter === value ? "student-filter-active" : ""}
                            onClick={() => setFilter(value)}
                            aria-pressed={filter === value}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="student-card-grid">
                {filteredStudents.map((student) => (
                    <article
                        className="student-information-card"
                        key={`${student.className}-${student.rollNo}`}
                    >
                        <dl>
                            <div>
                                <dt>Student Name</dt>
                                <dd>{student.studentName}</dd>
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
                        </dl>
                    </article>
                ))}
            </div>

            {filteredStudents.length === 0 && (
                <p className="student-information-empty">No students match your search.</p>
            )}
        </section>
    );
}

export default Result;
