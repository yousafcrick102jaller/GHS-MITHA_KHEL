import { useEffect, useState } from "react";
import { allowedUsers } from "../data/allowedUsers";
import "./AccessGate.css";

const ACCESS_KEY = "accessAllowed";

function normalizeText(value) {
    return value.trim().replace(/\s+/g, " ").toLowerCase();
}

function normalizePhone(value) {
    return value.replace(/[ -]/g, "");
}

function AccessGate({ children }) {
    const [allowed, setAllowed] = useState(
        () => sessionStorage.getItem(ACCESS_KEY) === "yes",
    );
    const [name, setName] = useState("");
    const [fatherName, setFatherName] = useState("");
    const [phone, setPhone] = useState("");
    const [error, setError] = useState("");
    const [shake, setShake] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (!shake) return;
        const timer = window.setTimeout(() => setShake(false), 450);
        return () => window.clearTimeout(timer);
    }, [shake]);

    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");

        const normalizedName = normalizeText(name);
        const normalizedFatherName = normalizeText(fatherName);
        const normalizedPhone = normalizePhone(phone);
        const matchedUser = allowedUsers.find(
            (user) =>
                normalizeText(user.name) === normalizedName &&
                normalizeText(user.fatherName) === normalizedFatherName &&
                normalizePhone(user.phone) === normalizedPhone,
        );

        if (!matchedUser) {
            setError("Access Denied. You are not allowed.");
            setShake(true);
            return;
        }

        sessionStorage.setItem(ACCESS_KEY, "yes");
        setSuccess(true);
        window.setTimeout(() => {
            setAllowed(true);
            setSuccess(false);
        }, 700);
    };

    const handleLogout = () => {
        sessionStorage.removeItem(ACCESS_KEY);
        setAllowed(false);
        setSuccess(false);
        setName("");
        setFatherName("");
        setPhone("");
        setError("");
    };

    if (allowed) {
        return (
            <>
                <button
                    className="access-logout"
                    type="button"
                    onClick={handleLogout}
                    aria-label="Lock or logout"
                >
                    <span aria-hidden="true">🔒</span>
                    Lock / Logout
                </button>
                <div className="access-page-enter">{children}</div>
            </>
        );
    }

    return (
        <main className="access-gate">
            <div className="access-orb access-orb-one" aria-hidden="true" />
            <div className="access-orb access-orb-two" aria-hidden="true" />
            <section
                className={`access-card${shake ? " access-card-shake" : ""}`}
                aria-labelledby="access-heading"
            >
                {success ? (
                    <div className="access-success" role="status">
                        <div className="access-success-tick" aria-hidden="true">
                            <svg viewBox="0 0 52 52">
                                <circle cx="26" cy="26" r="24" />
                                <path d="M15 27l7 7 15-17" />
                            </svg>
                        </div>
                        <h2>Access Granted</h2>
                        <p>Opening your page...</p>
                    </div>
                ) : (
                    <>
                        <img
                            className="access-logo"
                            src="/info/G_H_S%20LOGO.jpg"
                            alt="GHS Mitha Khel school logo"
                        />
                        <div className="access-heading-wrap">
                            <h1 id="access-heading">Welcome Back</h1>
                            <p>Only Allowed Team Members Can Open Result &amp; Team</p>
                        </div>
                        <form className="access-form" onSubmit={handleSubmit}>
                            <label className="access-field">
                                <span>Your Name</span>
                                <div className="access-input-wrap">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" />
                                    </svg>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(event) => setName(event.target.value)}
                                        autoComplete="name"
                                        placeholder="Your Name"
                                        required
                                    />
                                </div>
                            </label>
                            <label className="access-field">
                                <span>Father Name</span>
                                <div className="access-input-wrap">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" />
                                    </svg>
                                    <input
                                        type="text"
                                        value={fatherName}
                                        onChange={(event) => setFatherName(event.target.value)}
                                        autoComplete="off"
                                        placeholder="Father Name"
                                        required
                                    />
                                </div>
                            </label>
                            <label className="access-field">
                                <span>Phone Number</span>
                                <div className="access-input-wrap">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-4-2-2 2c-3.2-1.4-5.6-3.8-7-7l2-2-3-5Z" />
                                    </svg>
                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={(event) => setPhone(event.target.value)}
                                        autoComplete="tel"
                                        placeholder="Phone Number"
                                        required
                                    />
                                </div>
                            </label>
                            {error && (
                                <p className="access-error" role="alert">
                                    {error}
                                </p>
                            )}
                            <button className="access-open" type="submit">
                                <span>Open</span>
                            </button>
                        </form>
                    </>
                )}
            </section>
        </main>
    );
}

export default AccessGate;
