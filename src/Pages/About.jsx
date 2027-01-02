import "./About.css";

const whyChooseItems = [
    {
        title: "Experienced Teachers",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3 2.8 7.5 12 12l7.2-3.5V15h2V7.5L12 3Z" />
                <path d="M5.5 10v4.2c0 2 2.9 3.8 6.5 3.8s6.5-1.8 6.5-3.8V10L12 13 5.5 10Z" />
            </svg>
        ),
    },
    {
        title: "Science Lab",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 2h6v2h-1v5l5 8.5A2.8 2.8 0 0 1 16.6 22H7.4a2.8 2.8 0 0 1-2.4-4.5L10 9V4H9V2Zm3 8.2L7.1 18.3a.8.8 0 0 0 .7 1.2h8.4a.8.8 0 0 0 .7-1.2L12 10.2Z" />
            </svg>
        ),
    },
    {
        title: "Computer Lab",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="4" width="18" height="13" rx="2" />
                <path d="M8 21h8M12 17v4" />
            </svg>
        ),
    },
    {
        title: "Sports Ground",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="m8.5 4.7 3.1 3.2-2.1 3.8H5.8M15.5 4.7l-3.1 3.2 2.1 3.8h3.7M5.8 11.7l-.9 5.1 4.4 2.4 2.7-4.1-2.5-3.4M18.2 11.7l.9 5.1-4.4 2.4-2.7-4.1 2.5-3.4" />
            </svg>
        ),
    },
];

const stats = [
    { number: "850+", label: "Students" },
    { number: "35+", label: "Teachers" },
    { number: "95%", label: "Result" },
    { number: "40+", label: "Years" },
];

const teachers = [
    { name: "Jamal Shareef Sir", subject: "Maths Teacher", photo: "/public/seniors/maths.jpg" },
    { name: "Sadeeq Ur Rehman Sir", subject: "Islamiyat Teacher", photo: "/public/seniors/islamiyat.jpg" },
    { name: "Mujthaba Ahmad Sir", subject: "Biology Teacher", photo: "/public/seniors/biology.jpg" },
    { name: "Mir Saed Khan Sir", subject: "Chemistry Teacher", photo: "/public/seniors/chemistry.jpg" },
    { name: "Muhammad Yaseen Sir", subject: "Computer Science Teacher", photo: "/public/seniors/computer.jpg" },
    { name: "Rashid Zaman Sir", subject: "Physics Teacher", photo: "/public/seniors/physics.jpg" }
];

const facilities = [
    { name: "Camera Facility", photo: "/facility/CAmeras-systems.jpg" },
    { name: "Lab Facility", photo: "/facility/Scie-lab.jpg" },
    { name: "Computer Lab Facility", photo: "/facility/Comput-lab.jpg" },
    { name: "Playground Facility", photo: "/facility/playground.jpg" },
    { name: "School Office Facility", photo: "/facility/School-office.jpg" },
];

function About() {
    const handleStoryImageError = (event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = "/info/School-Building.jpg";
    };

    return (
        <main className="about-page">
            <section className="about-banner">
                <div className="about-banner-content">
                    <span className="about-eyebrow">Govt High School Mitha Khel Karak</span>
                    <h1>About Our School</h1>
                    <p>Learning Today, Leading Tomorrow</p>
                </div>
            </section>

            <section className="about-section story-section">
                <div className="section-heading">
                    <span>Our Journey</span>
                    <h2>Our Story</h2>
                </div>
                <div className="story-grid">
                    <div className="story-copy">
                        <p>
                            Govt High School Mitha Khel Karak has long stood as a trusted
                            institution for quality education in our community. Built on a
                            strong commitment to discipline, knowledge, and character, the
                            school has helped generations of students develop the confidence
                            to learn, grow, and contribute meaningfully to society.
                        </p>
                        <p>
                            Over the years, our school has continued to improve its teaching,
                            facilities, and student support. We believe every learner deserves
                            a safe and inspiring environment where curiosity is encouraged,
                            talent is nurtured, and strong values prepare young minds to lead
                            with purpose tomorrow.
                        </p>
                    </div>
                    <div className="story-image-wrap">
                        <img
                            src="/photos/photo1.jpg"
                            alt="Govt High School Mitha Khel Karak"
                            onError={handleStoryImageError}
                        />
                    </div>
                </div>
            </section>

            <section className="about-section principal-section">
                <div className="leaders-stage">
                    <article className="leader-card principal-card">
                        <span className="hacker-label">
                            &gt;_ PRINCIPAL.EXE<i aria-hidden="true" />
                        </span>
                        <div className="leader-photo">
                            <img
                                src="/public/seniors/principal.jpg"
                                alt="Abdul Wahab Sir, Principal"
                            />
                        </div>
                        <div className="leader-copy">
                            <h2>Abdul Wahab Sir</h2>
                            <h3>Principal</h3>
                            <p>
                                &ldquo;Discipline, hard work and honesty are the keys to success.&rdquo;
                            </p>
                        </div>
                    </article>

                    <div className="leader-connector" aria-label="Connecting arrows">
                        <div className="connector-line" aria-hidden="true" />
                        <div className="double-arrows" aria-hidden="true">
                            <span>&lt;--</span>
                            <span>--&gt;</span>
                        </div>
                        <div className="leaders-circle">OUR LEADERS</div>
                    </div>

                    <article className="leader-card vice-principal-card">
                        <span className="hacker-label">
                            &gt;_ VICE_PRINCIPAL.EXE<i aria-hidden="true" />
                        </span>
                        <div className="leader-photo">
                            <img
                                src="/public/seniors/vice.jpg"
                                alt="Rashid Zaman Sir, Vice Principal"
                            />
                        </div>
                        <div className="leader-copy">
                            <h2>Rashid Zaman Sir</h2>
                            <h3>Vice Principal</h3>
                            <p>
                                &ldquo;Every student can succeed with guidance, confidence and effort.&rdquo;
                            </p>
                        </div>
                    </article>

                    <div className="leaders-remarks">
                        &ldquo;Together we lead with discipline, honesty and dedication for the bright
                        future of every student of GHS Mitha Khel Karak.&rdquo;
                    </div>
                </div>
            </section>

            <section className="about-section teachers-section">
                <div className="section-heading centered-heading teachers-heading">
                    <span>&gt;_ OUR TEACHERS.EXE</span>
                    <h2>Meet Our Expert Faculty</h2>
                </div>
                <div className="teacher-flowchart">
                    <svg
                        className="teacher-flow-lines"
                        viewBox="0 0 1200 780"
                        aria-hidden="true"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <marker
                                id="teacher-arrow"
                                viewBox="0 0 10 10"
                                refX="8"
                                refY="5"
                                markerWidth="7"
                                markerHeight="7"
                                orient="auto"
                            >
                                <path d="M0 0 10 5 0 10Z" fill="#39ff88" />
                            </marker>
                            <path
                                id="teacher-flow-path"
                                d="M200 155 H600 H1000 V615 H200 H600 H1000"
                            />
                        </defs>
                        <use
                            href="#teacher-flow-path"
                            className="teacher-flow-path teacher-flow-path-base"
                        />
                        <use
                            href="#teacher-flow-path"
                            className="teacher-flow-path teacher-flow-path-animated"
                            markerMid="url(#teacher-arrow)"
                            markerEnd="url(#teacher-arrow)"
                        />
                        <circle r="6" fill="#39ff88" className="teacher-flow-dot">
                            <animateMotion
                                dur="4s"
                                repeatCount="indefinite"
                                rotate="auto"
                            >
                                <mpath href="#teacher-flow-path" />
                            </animateMotion>
                        </circle>
                        <circle r="4" fill="#ffffff" className="teacher-flow-dot">
                            <animateMotion
                                dur="4s"
                                begin="-2s"
                                repeatCount="indefinite"
                                rotate="auto"
                            >
                                <mpath href="#teacher-flow-path" />
                            </animateMotion>
                        </circle>
                    </svg>
                    <div className="teacher-mobile-line" aria-hidden="true" />
                    <div className="teacher-grid">
                        {teachers.map((teacher, index) => (
                            <article
                                className="teacher-card"
                                key={teacher.name}
                                style={{ "--teacher-delay": `${index * 0.12}s` }}
                            >
                                <span className="teacher-hacker-label">
                                    &gt;_ TEACHER_{String(index + 1).padStart(2, "0")}
                                </span>
                                <div className="teacher-photo">
                                    <img
                                        src={teacher.photo}
                                        alt={teacher.name}
                                        style={{
                                            objectFit: "cover",
                                            objectPosition: "top center",
                                        }}
                                        onError={(event) => {
                                            event.currentTarget.style.display = "none";
                                        }}
                                    />
                                </div>
                                <h3>{teacher.name}</h3>
                                <span className="teacher-specialization">
                                    {teacher.subject}
                                </span>
                                <div className="teacher-scan-line" aria-hidden="true" />
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="about-section about-facility-section">
                <style>{`
                    .about-facility-section {
                        padding-top: 3rem;
                    }

                    .about-facility-grid {
                        display: grid;
                        grid-template-columns: repeat(6, minmax(0, 1fr));
                        gap: 1.5rem;
                        max-width: 1120px;
                        margin: 2.5rem auto 0;
                    }

                    .about-facility-card {
                        grid-column: span 2;
                        position: relative;
                        aspect-ratio: 1 / 1;
                        overflow: hidden;
                        border-radius: 20px;
                        background: #e9eef2;
                        box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16);
                        transition: transform 0.25s ease, box-shadow 0.25s ease;
                    }

                    .about-facility-card:nth-child(4) {
                        grid-column: 2 / span 2;
                    }

                    .about-facility-card:nth-child(5) {
                        grid-column: 4 / span 2;
                    }

                    .about-facility-card:hover {
                        transform: translateY(-8px);
                        box-shadow: 0 18px 38px rgba(15, 23, 42, 0.22);
                    }

                    .about-facility-photo {
                        width: 100%;
                        height: 100%;
                        display: block;
                        object-fit: cover;
                    }

                    .about-facility-name {
                        position: absolute;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        min-height: 26%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        padding: 1rem 1.25rem;
                        border: 1px solid rgba(255, 255, 255, 0.4);
                        border-radius: 20px 20px 20px 20px;
                        background: rgba(255, 255, 255, 0.25);
                        -webkit-backdrop-filter: blur(12px);
                        backdrop-filter: blur(12px);
                        color: #ffffff;
                        font-size: clamp(1rem, 1.7vw, 1.35rem);
                        font-weight: 700;
                        text-align: center;
                        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.72);
                    }

                    @media (max-width: 767px) {
                        .about-facility-grid {
                            grid-template-columns: 1fr;
                            max-width: 420px;
                            gap: 1.25rem;
                        }

                        .about-facility-card,
                        .about-facility-card:nth-child(4),
                        .about-facility-card:nth-child(5) {
                            grid-column: auto;
                        }
                    }
                `}</style>
                <div className="section-heading centered-heading">
                    <span>Our Campus</span>
                    <h2>Our Facilities</h2>
                </div>
                <div className="about-facility-grid">
                    {facilities.map((facility) => (
                        <article className="about-facility-card" key={facility.name}>
                            <img
                                className="about-facility-photo"
                                src={facility.photo}
                                alt={facility.name}
                            />
                            <div className="about-facility-name">{facility.name}</div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="about-section about-location-section">
                <style>{`
                    .about-location-section {
                        padding-top: 3rem;
                    }

                    .about-location-map {
                        width: 100%;
                        height: 400px;
                        display: block;
                        overflow: hidden;
                        border: 0;
                        border-radius: 20px;
                        box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16);
                    }

                    .about-location-button {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        margin-top: 1.5rem;
                        padding: 0.85rem 1.35rem;
                        border-radius: 999px;
                        background: #1769aa;
                        color: #ffffff;
                        font-weight: 700;
                        text-decoration: none;
                        transition: transform 0.25s ease, background 0.25s ease;
                    }

                    .about-location-button:hover {
                        transform: translateY(-3px);
                        background: #11558a;
                    }

                    .about-location-button-wrap {
                        text-align: center;
                    }

                    @media (max-width: 767px) {
                        .about-location-map {
                            height: 400px;
                        }
                    }
                `}</style>
                <div className="section-heading centered-heading">
                    <span>Find Us</span>
                    <h2>Our School Location</h2>
                </div>
                <iframe
                    className="about-location-map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2831.7510419421574!2d71.19095117484392!3d33.14368496515856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d8877d57565c2d%3A0x821adff11714c104!2sGovt%20high%20school%20Mitha%20Khel!5e1!3m2!1sen!2s!4v1798794586517!5m2!1sen!2s"
                    width="100%"
                    height="400"
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title="Government High School Mitha Khel location"
                ></iframe>
                <div className="about-location-button-wrap">
                    <a
                        className="about-location-button"
                        href="https://www.google.com/maps/search/?api=1&query=33.14368496515856%2C71.19095117484392"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Open in Google Maps
                    </a>
                </div>
            </section>

            <section className="about-section mission-vision-section">
                <div className="section-heading centered-heading">
                    <span>Our Direction</span>
                    <h2>Mission and Vision</h2>
                </div>
                <div className="mission-vision-grid">
                    <article className="mission-vision-card">
                        <div className="card-icon mission-icon">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="12" cy="12" r="8" />
                                <circle cx="12" cy="12" r="3" />
                                <path d="m15 9 6-6M18 3h3v3" />
                            </svg>
                        </div>
                        <h3>Our Mission</h3>
                        <p>
                            To provide accessible, high-quality education that develops
                            academic ability, strong character, discipline, and a lifelong
                            passion for learning.
                        </p>
                    </article>
                    <article className="mission-vision-card">
                        <div className="card-icon vision-icon">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
                                <circle cx="12" cy="12" r="3" />
                            </svg>
                        </div>
                        <h3>Our Vision</h3>
                        <p>
                            To be a leading school where every student is inspired to achieve
                            excellence, embrace innovation, and serve the community with
                            honesty and leadership.
                        </p>
                    </article>
                </div>
            </section>

            <section className="about-section why-section">
                <div className="section-heading centered-heading">
                    <span>What Makes Us Different</span>
                    <h2>Why Choose Us</h2>
                </div>
                <div className="why-grid">
                    {whyChooseItems.map((item) => (
                        <article className="why-card" key={item.title}>
                            <div className="why-icon">{item.icon}</div>
                            <h3>{item.title}</h3>
                        </article>
                    ))}
                </div>
            </section>

            <section className="about-section stats-section">
                <div className="section-heading centered-heading">
                    <span>Our Impact</span>
                    <h2>School Stats</h2>
                </div>
                <div className="stats-grid">
                    {stats.map((stat) => (
                        <article className="stat-card" key={stat.label}>
                            <strong>{stat.number}</strong>
                            <span>{stat.label}</span>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}
export default About;