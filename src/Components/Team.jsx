import { useState } from "react";
import AccessGate from "./AccessGate";
import "./Team.css";

const teacherRules = [
    "Reach school on time",
    "Complete syllabus on time",
    "Keep class discipline",
    "Check homework daily",
    "Respect students and staff",
    "Follow school timetable",
];

const studentRules = [
    "Wear clean school uniform",
    "Reach school on time",
    "Respect teachers and students",
    "Do homework daily",
    "Keep school clean",
    "No mobile phone in school",
];

function Team() {
    const [teacherStatus, setTeacherStatus] = useState("");
    const [studentStatus, setStudentStatus] = useState("");
    const [formMaster, setFormMaster] = useState("Yes");
    const [principalMessage, setPrincipalMessage] = useState("");
    const [principalMessages, setPrincipalMessages] = useState([
        "School will remain closed tomorrow. - Principal",
    ]);

    const sendTeacherMessage = (event) => {
        event.preventDefault();
        setTeacherStatus("Message Sent to Principal");
        event.currentTarget.reset();
        setFormMaster("Yes");
    };

    const sendStudentApplication = (event) => {
        event.preventDefault();
        setStudentStatus("Application Sent");
        event.currentTarget.reset();
    };

    const sendToAll = (event) => {
        event.preventDefault();
        const message = principalMessage.trim();
        if (!message) return;
        setPrincipalMessages((messages) => [
            `${message} - Principal`,
            ...messages,
        ]);
        setPrincipalMessage("");
    };

    return (
        <AccessGate>
        <main className="team-page">
            <section className="team-section team-teachers">
                <div className="team-section-heading">
                    <span className="team-section-label">For Teachers</span>
                    <h1>Teacher Rules and Regulations</h1>
                </div>

                <div className="team-rules-grid">
                    {teacherRules.map((rule, index) => (
                        <article className="team-rule-card" key={rule}>
                            <span className="team-rule-number">{index + 1}</span>
                            <p>{rule}</p>
                        </article>
                    ))}
                </div>

                <div className="team-form-wrap">
                    <h2>Teacher Message Form</h2>
                    <form className="team-form" onSubmit={sendTeacherMessage}>
                        <label className="team-field">
                            <span>Teacher Name</span>
                            <input name="teacherName" type="text" required />
                        </label>
                        <label className="team-field">
                            <span>Contact Number</span>
                            <input name="contactNumber" type="tel" required />
                        </label>
                        <label className="team-field">
                            <span>Email Address</span>
                            <input name="email" type="email" required />
                        </label>
                        <label className="team-field">
                            <span>Post</span>
                            <select name="post" required defaultValue="">
                                <option value="" disabled>Select CT or SST</option>
                                <option value="CT">CT</option>
                                <option value="SST">SST</option>
                            </select>
                        </label>
                        <label className="team-field">
                            <span>Are you Form Master?</span>
                            <select
                                name="formMaster"
                                value={formMaster}
                                onChange={(event) => setFormMaster(event.target.value)}
                            >
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </select>
                        </label>
                        {formMaster === "No" && (
                            <label className="team-field">
                                <span>Form Master</span>
                                <input value="Nil" readOnly />
                            </label>
                        )}
                        <label className="team-field team-field-wide">
                            <span>Message for Principal</span>
                            <textarea name="message" rows="5" required />
                        </label>
                        <button className="team-send-button team-field-wide" type="submit">
                            Send
                        </button>
                        {teacherStatus && (
                            <p className="team-success team-field-wide" role="status">
                                {teacherStatus}
                            </p>
                        )}
                    </form>
                </div>
            </section>

            <section className="team-section team-students">
                <div className="team-section-heading">
                    <span className="team-section-label">For Students Only, not for staff</span>
                    <h2>Student Rules and Regulations</h2>
                </div>

                <div className="team-rules-grid">
                    {studentRules.map((rule, index) => (
                        <article className="team-rule-card" key={rule}>
                            <span className="team-rule-number">{index + 1}</span>
                            <p>{rule}</p>
                        </article>
                    ))}
                </div>

                <div className="team-form-wrap">
                    <h2>Student Form</h2>
                    <form className="team-form" onSubmit={sendStudentApplication}>
                        <label className="team-field">
                            <span>Student Name</span>
                            <input name="studentName" type="text" required />
                        </label>
                        <label className="team-field">
                            <span>Father Name</span>
                            <input name="fatherName" type="text" required />
                        </label>
                        <label className="team-field">
                            <span>Class</span>
                            <input name="class" type="text" required />
                        </label>
                        <label className="team-field">
                            <span>Roll No</span>
                            <input name="rollNo" type="text" required />
                        </label>
                        <label className="team-field team-field-wide">
                            <span>Select</span>
                            <select name="applicationType" required defaultValue="">
                                <option value="" disabled>Select Leaving Application or Certificate</option>
                                <option value="Leaving Application">Leaving Application</option>
                                <option value="Certificate">Certificate</option>
                            </select>
                        </label>
                        <label className="team-field team-field-wide">
                            <span>Message</span>
                            <textarea name="message" rows="5" required />
                        </label>
                        <button className="team-send-button team-field-wide" type="submit">
                            Send
                        </button>
                        {studentStatus && (
                            <p className="team-success team-field-wide" role="status">
                                {studentStatus}
                            </p>
                        )}
                    </form>
                </div>
            </section>

            <section className="team-section team-principal">
                <div className="team-section-heading">
                    <span className="team-section-label">For Principal</span>
                    <h2>Principal Message for All</h2>
                    <p>
                        Principal can write one message for all students, teachers and parents.
                    </p>
                </div>

                <form className="team-principal-form" onSubmit={sendToAll}>
                    <label className="team-field">
                        <span>Principal Message</span>
                        <textarea
                            rows="6"
                            value={principalMessage}
                            onChange={(event) => setPrincipalMessage(event.target.value)}
                            required
                        />
                    </label>
                    <button className="team-send-button" type="submit">
                        Send to All
                    </button>
                </form>

                <div className="team-message-list">
                    <h2>Principal Messages</h2>
                    {principalMessages.map((message, index) => (
                        <article className="team-message-card" key={`${message}-${index}`}>
                            <p>{message}</p>
                        </article>
                    ))}
                </div>
            </section>
        </main>
        </AccessGate>
    );
}

export default Team;
