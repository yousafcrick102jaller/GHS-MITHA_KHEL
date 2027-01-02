import { useState } from "react";
import "./Contact.css";

const phoneNumbers = [
    { label: "Principal Office", number: "+92 3XX XXXXXXX" },
    { label: "School Office", number: "+92 3XX XXXXXXX" },
    { label: "Admission Office", number: "+92 3XX XXXXXXX" },
    { label: "Vice Principal", number: "+92 3XX XXXXXXX" },
    { label: "WhatsApp Number", number: "+92 3XX XXXXXXX" },
];

const emails = [
    { label: "School", address: "school@example.com" },
    { label: "Admission", address: "admission@example.com" },
    { label: "Principal", address: "principal@example.com" },
];

function PhoneIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.68 2.8a2 2 0 0 1-.45 2.11L8.07 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.32 1.84.55 2.8.68A2 2 0 0 1 22 16.92Z" />
        </svg>
    );
}

function EmailIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
        </svg>
    );
}

function LocationIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
        </svg>
    );
}

function ClockIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </svg>
    );
}

function Contact() {
    const [messageSent, setMessageSent] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        setMessageSent(true);
    }

    return (
        <main className="contact-page">
            <section className="contact-hero">
                <div className="contact-hero-glow contact-hero-glow-one" aria-hidden="true" />
                <div className="contact-hero-glow contact-hero-glow-two" aria-hidden="true" />
                <div className="contact-hero-content">
                    <span className="contact-hero-eyebrow">GHS Mitha Khel</span>
                    <h1>Contact Us</h1>
                    <p>We are here to help you</p>
                </div>
            </section>

            <div className="contact-content">
                <section className="contact-section" aria-labelledby="contact-numbers-title">
                    <div className="contact-section-heading">
                        <span>Call Us</span>
                        <h2 id="contact-numbers-title">Contact Numbers</h2>
                        <p>Choose the office you need and connect with us directly.</p>
                    </div>
                    <div className="contact-card-grid contact-phone-grid">
                        {phoneNumbers.map((item) => (
                            <a
                                className="contact-card contact-phone-card"
                                href="tel:+923000000000"
                                key={item.label}
                            >
                                <span className="contact-card-icon"><PhoneIcon /></span>
                                <span className="contact-card-label">{item.label}</span>
                                <strong>{item.number}</strong>
                                <span className="contact-card-action">Tap to call</span>
                            </a>
                        ))}
                    </div>
                </section>

                <section className="contact-section" aria-labelledby="contact-emails-title">
                    <div className="contact-section-heading">
                        <span>Write to Us</span>
                        <h2 id="contact-emails-title">Email Addresses</h2>
                        <p>Send an email to the relevant school department.</p>
                    </div>
                    <div className="contact-card-grid contact-email-grid">
                        {emails.map((item) => (
                            <a
                                className="contact-card contact-email-card"
                                href={`mailto:${item.address}`}
                                key={item.address}
                            >
                                <span className="contact-card-icon"><EmailIcon /></span>
                                <span className="contact-card-label">{item.label}</span>
                                <strong>{item.address}</strong>
                                <span className="contact-card-action">Open email</span>
                            </a>
                        ))}
                    </div>
                </section>

                <section className="contact-section" aria-labelledby="contact-address-title">
                    <div className="contact-section-heading">
                        <span>Visit Us</span>
                        <h2 id="contact-address-title">School Address & Office Timing</h2>
                        <p>Our school is open from Monday to Saturday.</p>
                    </div>
                    <div className="contact-address-card">
                        <div className="contact-address-block">
                            <span className="contact-card-icon"><LocationIcon /></span>
                            <div>
                                <span className="contact-card-label">School Address</span>
                                <h3>GHS Mitha Khel</h3>
                            </div>
                        </div>
                        <div className="contact-address-divider" aria-hidden="true" />
                        <div className="contact-address-block">
                            <span className="contact-card-icon"><ClockIcon /></span>
                            <div>
                                <span className="contact-card-label">Office Timing</span>
                                <h3>Monday to Saturday, 8:00 AM to 2:00 PM</h3>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="contact-section contact-form-section" aria-labelledby="contact-form-title">
                    <div className="contact-section-heading">
                        <span>Send a Note</span>
                        <h2 id="contact-form-title">Send Message</h2>
                        <p>Fill in the form and our school team will receive your message.</p>
                    </div>
                    <div className="contact-form-card">
                        {messageSent ? (
                            <div className="contact-message-sent" role="status">Message Sent</div>
                        ) : (
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="contact-form-row">
                                    <label className="contact-form-field">
                                        <span>Name</span>
                                        <input type="text" name="name" placeholder="Your name" required />
                                    </label>
                                    <label className="contact-form-field">
                                        <span>Phone Number</span>
                                        <input type="tel" name="phone" placeholder="Your phone number" required />
                                    </label>
                                </div>
                                <label className="contact-form-field">
                                    <span>Subject</span>
                                    <input type="text" name="subject" placeholder="Message subject" required />
                                </label>
                                <label className="contact-form-field">
                                    <span>Message</span>
                                    <textarea name="message" rows="7" placeholder="Write your message" required />
                                </label>
                                <button className="contact-send-button" type="submit">Send</button>
                            </form>
                        )}
                    </div>
                </section>

                <section className="contact-section contact-map-section" aria-labelledby="contact-map-title">
                    <div className="contact-section-heading">
                        <span>Find Us</span>
                        <h2 id="contact-map-title">Our School Location</h2>
                        <p>View the school location on Google Maps.</p>
                    </div>
                    <div className="contact-map-frame">
                        <iframe
                            className="contact-map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2831.7510419421574!2d71.19095117484392!3d33.14368496515856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d8877d57565c2d%3A0x821adff11714c104!2sGovt%20high%20school%20Mitha%20Khel!5e1!3m2!1sen!2s!4v1798794586517!5m2!1sen!2s"
                            width="100%"
                            height="400"
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            title="Government High School Mitha Khel location"
                        />
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Contact;