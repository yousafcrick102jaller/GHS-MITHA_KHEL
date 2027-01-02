import { useEffect, useRef, useState } from "react";
import './Hero.css';

const carouselSlides = [
    "/info/Hero-photo-1.jpg",
    "/info/Hero-photo-2.jpg",
    "/info/Hero-photo-3.jpg",
    "/info/School-Building.jpg",
];

const carouselText = [
    {
        small: "Welcome to",
        heading: "GHS Mitha Khel",
        tagline: "Learn, Grow, Lead",
    },
    {
        small: "",
        heading: "Best Teachers, Bright Future",
        tagline: "Experienced & Caring Staff",
    },
    {
        small: "",
        heading: "Sports, Discipline & Character",
        tagline: "Building Strong Students",
    },
    {
        small: "",
        heading: "Admissions Open 2026",
        tagline: "Join Our School Family",
    },
];

function Hero () {
    const [activeSlide, setActiveSlide] = useState(0);
    const rulesRef = useRef(null);

    useEffect(() => {
        const carouselTimer = window.setInterval(() => {
            setActiveSlide((current) => (current + 1) % carouselSlides.length);
        }, 4000);

        return () => window.clearInterval(carouselTimer);
    }, []);

    useEffect(() => {
        const rulesSection = rulesRef.current;
        if (!rulesSection) return undefined;

        const ruleCards = rulesSection.querySelectorAll(".school-rule");
        if (!("IntersectionObserver" in window)) {
            ruleCards.forEach((card) => card.classList.add("is-visible"));
            return undefined;
        }

        const ruleObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
        );

        ruleCards.forEach((card) => ruleObserver.observe(card));
        return () => ruleObserver.disconnect();
    }, []);

    const showPreviousSlide = () => {
        setActiveSlide((current) =>
            current === 0 ? carouselSlides.length - 1 : current - 1,
        );
    };

    const showNextSlide = () => {
        setActiveSlide((current) => (current + 1) % carouselSlides.length);
    };

    return (
        <section className="hero-section" id="home" aria-labelledby="hero-title">
            <div className="hero-carousel" aria-roledescription="carousel" aria-label="School highlights">
                {carouselSlides.map((slide, index) => (
                    <img
                        className={`carousel-image ${index === activeSlide ? "is-active" : ""}`}
                        src={slide}
                        alt=""
                        aria-hidden="true"
                        key={slide}
                    />
                ))}
                <div className="carousel-overlay" aria-hidden="true" />

                <div className="carousel-content" key={activeSlide}>
                    <p className="carousel-welcome">{carouselText[activeSlide].small}</p>
                    <h1 id="hero-title">{carouselText[activeSlide].heading}</h1>
                    <p className="carousel-tagline">{carouselText[activeSlide].tagline}</p>
                    <div className="carousel-actions">
                        <a className="carousel-primary" href="#apply">Admission Open</a>
                        <a className="carousel-secondary" href="#about">Explore School</a>
                    </div>
                </div>

                <div className="carousel-arrows">
                    <button type="button" onClick={showPreviousSlide} aria-label="Previous slide">
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                    </button>
                    <button type="button" onClick={showNextSlide} aria-label="Next slide">
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m9 18 6-6-6-6" />
                        </svg>
                    </button>
                </div>

                <div className="carousel-dots" aria-label="Choose a slide">
                    {carouselSlides.map((slide, index) => (
                        <button
                            className={index === activeSlide ? "is-active" : ""}
                            type="button"
                            onClick={() => setActiveSlide(index)}
                            aria-label={`Show slide ${index + 1}`}
                            aria-current={index === activeSlide ? "true" : undefined}
                            key={slide}
                        />
                    ))}
                </div>
            </div>

            <div className="hero-below">
            <div className="hero-metric-grid" aria-label="School figures">
                <article className="school-stat-card school-stat-students">
                    <div className="metric-top">
                        <span className="metric-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </span>
                        <span className="metric-kicker">In our school</span>
                    </div>
                    <div className="metric-number">500<span>+</span></div>
                    <h2>Students</h2>
                    <div className="metric-progress">
                        <span className="metric-progress-track" aria-hidden="true">
                            <span className="metric-progress-fill student-progress" />
                        </span>
                        <strong>—%</strong>
                    </div>
                    <p>Student percentage <span>Exact % pending</span></p>
                </article>

                <article className="school-stat-card school-stat-teachers">
                    <div className="metric-top">
                        <span className="metric-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 3 2 8l10 5 10-5-10-5Z" />
                                <path d="M6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5" />
                            </svg>
                        </span>
                        <span className="metric-kicker">Teaching team</span>
                    </div>
                    <div className="metric-number">30<span>+</span></div>
                    <h2>Teachers</h2>
                    <div className="metric-progress">
                        <span className="metric-progress-track" aria-hidden="true">
                            <span className="metric-progress-fill teacher-progress" />
                        </span>
                        <strong>30+</strong>
                    </div>
                    <p>Teaching team <span>30+ educators</span></p>
                </article>

                <article className="school-stat-card school-stat-results">
                    <div className="metric-top">
                        <span className="metric-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M8 21h8M12 17v4" />
                                <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
                                <path d="M7 6H4v3a4 4 0 0 0 4 4M17 6h3v3a4 4 0 0 1-4 4" />
                            </svg>
                        </span>
                        <span className="metric-kicker">Our focus</span>
                    </div>
                    <div className="metric-number">95<span>%+</span></div>
                    <h2>Results & Moral Focus</h2>
                    <div className="metric-progress">
                        <span className="metric-progress-track" aria-hidden="true">
                            <span className="metric-progress-fill outcome-progress" />
                        </span>
                        <strong>95%+</strong>
                    </div>
                    <p>Results outcomes <span>Character & values focus</span></p>
                </article>
            </div>

            <section className="school-map-section" aria-labelledby="school-location-title">
                <h2 id="school-location-title">📍 Our School Location</h2>
                <div className="school-map-frame">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2831.7510419421574!2d71.19095117484392!3d33.14368496515856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d8877d57565c2d%3A0x821adff11714c104!2sGovt%20high%20school%20Mitha%20Khel!5e1!3m2!1sen!2s!4v1798794586517!5m2!1sen!2s"
                        width="100%"
                        height="400"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        title="Government High School Mitha Khel location"
                    ></iframe>
                </div>
            </section>

            <section className="about-school-section" id="about" aria-labelledby="about-school-title">
                <h2 id="about-school-title">About GHS Mitha Khel Karak</h2>
                <span className="about-school-line" aria-hidden="true" />
                <p>
                    Govt High School Mitha Khel Karak is a place where students
                    learn, grow and lead. We focus on quality education, discipline,
                    character building and bright future of every student. Our
                    experienced teachers work hard to make students successful in
                    studies and in life.
                </p>
            </section>

            <section ref={rulesRef} className="school-rules-section" aria-labelledby="school-rules-title">
                <h2 id="school-rules-title">RULES & REGULATIONS</h2>
                <span className="school-rules-line" aria-hidden="true" />

                <div className="school-rule">
                    <span className="rule-number">01</span>
                    <div className="rule-copy">
                        <h3>Discipline & Punctuality</h3>
                        <p>
                            Students must come on time, respect teachers, and maintain
                            discipline in class and school.
                        </p>
                    </div>
                    <span className="rule-shield" aria-hidden="true">🛡️</span>
                </div>

                <div className="school-rule">
                    <span className="rule-number">02</span>
                    <div className="rule-copy">
                        <h3>Uniform & Appearance</h3>
                        <p>
                            Clean and complete school uniform is compulsory every day.
                            Students must look neat and tidy.
                        </p>
                    </div>
                    <span className="rule-shield" aria-hidden="true">🛡️</span>
                </div>

                <div className="school-rule">
                    <span className="rule-number">03</span>
                    <div className="rule-copy">
                        <h3>Attendance & Studies</h3>
                        <p>
                            Regular attendance is must. Students must complete homework
                            daily and prepare for tests.
                        </p>
                    </div>
                    <span className="rule-shield" aria-hidden="true">🛡️</span>
                </div>

                <div className="school-rule">
                    <span className="rule-number">04</span>
                    <div className="rule-copy">
                        <h3>Respect & Behaviour</h3>
                        <p>
                            No fighting, no bad language. Respect teachers, staff, and
                            fellow students always.
                        </p>
                    </div>
                    <span className="rule-shield" aria-hidden="true">🛡️</span>
                </div>

                <div className="school-rule">
                    <span className="rule-number">05</span>
                    <div className="rule-copy">
                        <h3>Mobile & Cleanliness</h3>
                        <p>
                            Mobile phones are not allowed in school. Keep classrooms,
                            ground, and school clean.
                        </p>
                    </div>
                    <span className="rule-shield" aria-hidden="true">🛡️</span>
                </div>
            </section>
            </div>

            <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
                <span>Discover more</span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </a>
        </section>
    )
}
export default Hero;