import "./Footer.css";

const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About the School", href: "#about" },
    { label: "Admission", href: "#apply" },
    { label: "Student Info", href: "#results" },
    { label: "Our Team", href: "#our-team" },
];

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="site-footer" id="contacts">
            <div className="footer-decoration footer-decoration-one" aria-hidden="true" />
            <div className="footer-decoration footer-decoration-two" aria-hidden="true" />

            <div className="footer-shell">
                <div className="footer-grid">
                    <section className="footer-brand" aria-labelledby="footer-brand-title">
                        <a className="footer-logo-link" href="#home">
                            <span className="footer-logo-frame">
                                <img
                                    src="/info/G_H_S%20LOGO.jpg"
                                    alt="GHS Mitha Khel school crest"
                                />
                            </span>
                            <span>
                                <strong id="footer-brand-title">GHS Mitha Khel</strong>
                                <small>Government High School</small>
                            </span>
                        </a>
                        <p>
                            A caring school community where students learn, grow,
                            lead and build a bright future through education,
                            discipline and strong character.
                        </p>
                        <a className="footer-map-link" href="#school-location-title">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                                <circle cx="12" cy="10" r="2.5" />
                            </svg>
                            View our school location
                        </a>
                    </section>

                    <section className="footer-column" aria-labelledby="footer-links-title">
                        <h2 id="footer-links-title">Quick Links</h2>
                        <span className="footer-heading-line" aria-hidden="true" />
                        <ul>
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href}>
                                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="m9 18 6-6-6-6" />
                                        </svg>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="footer-column footer-contact" aria-labelledby="footer-contact-title">
                        <h2 id="footer-contact-title">Contact & Visit</h2>
                        <span className="footer-heading-line" aria-hidden="true" />
                        <address>
                            <div className="footer-contact-item">
                                <span className="footer-contact-icon" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                                        <circle cx="12" cy="10" r="2.5" />
                                    </svg>
                                </span>
                                <span>
                                    <strong>School Location</strong>
                                    Mitha Khel, Karak<br />
                                    Khyber Pakhtunkhwa, Pakistan
                                </span>
                            </div>
                            <div className="footer-contact-item">
                                <span className="footer-contact-icon" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="9" />
                                        <path d="M12 7v5l3 2" />
                                    </svg>
                                </span>
                                <span>
                                    <strong>School Office</strong>
                                    Visit the school campus during<br />
                                    regular school hours
                                </span>
                            </div>
                        </address>
                    </section>

                    <section className="footer-column footer-mission" aria-labelledby="footer-mission-title">
                        <h2 id="footer-mission-title">Our Mission</h2>
                        <span className="footer-heading-line" aria-hidden="true" />
                        <p>
                            To provide quality education, discipline and moral
                            guidance so every student can learn confidently,
                            lead responsibly and succeed in life.
                        </p>
                        <a className="footer-cta" href="#about">
                            Discover our school
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14" />
                                <path d="m13 6 6 6-6 6" />
                            </svg>
                        </a>
                    </section>
                </div>

                <div className="footer-bottom">
                    <p>
                        © {currentYear} GHS Mitha Khel. All rights reserved.
                    </p>
                    <p>
                        Learn <span>•</span> Lead <span>•</span> Succeed
                    </p>
                    <a href="#home">
                        Back to top
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m18 15-6-6-6 6" />
                        </svg>
                    </a>
                </div>
            </div>
        </footer>
    );
}
export default Footer;