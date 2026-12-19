import { Link } from 'react-router-dom'
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import Card from '../components/Card.jsx'
import { ArrowIcon, GitHubIcon, LinkedInIcon, FileIcon, ChevronIcon } from '../components/Icons.jsx'

/* ---------- Content ---------- */

const education = [
    {
        title: "York University, Toronto, ON:",
        lines: ["Computer Science BA, Honours - Third Year", "GPA: 6.80/9.00 ≈ 3.02/4.00"],
    },
    {
        title: "Notable Coursework:",
        text: "Advanced Object Oriented Programming, Data Structures & Algorithms, Software Tools, Computer Organization, Discrete Mathematics",
    },
]

const skills = [
    {
        title: "Programming Languages:",
        text: "Java, Python, JavaScript, TypeScript, SQL, C, C#, HTML, CSS, Bash, Risc-V Assembly",
    },
    {
        title: "Frameworks and Libraries:",
        text: "React.js, NetworkX, Next.js, Node.js, Flask, FastAPI, Leaflet.js",
    },
    {
        title: "Tools and Platforms:",
        text: "Git, Github, PostgreSQL, JUnit, Visual Studio Code, Eclipse IDE, Claude Code",
    },
    {
        title: "Concepts and Specializations:",
        text: "OOP, API Development, Full Stack Development, Software Testing, Algorithms, Database Management, Software Design Patterns, SOLID, UML Design, Prompt Engineering",
    },
]

const projects = [
    {
        title: "SmartPrep: Food Waste Reduction Software",
        badge: "UNHack 2026 Hackathon",
        text: "Full stack inventory planning software for small businesses with Python, SQLite, and JavaScript. Utilizes a newsvendor prediction model to recommend an optimized number of menu items to prepare each day, minimizing food waste and maximizing profits.",
        url: "https://canva.link/0a1fb5ehqb9ekn6",
        linkText: "Check out the pitch deck here!",
    },
    {
        title: "AI Music Discovery",
        badge: "Full Stack Web Application",
        text: "Custom built and trained AI model that recommends user new artists based on their top listened to Spotify artists. Built in TypeScript and Python and utilizes Spotify and Last.fm APIs.",
        url: "https://drive.google.com/file/d/1vDmLv1h6fp1rgUCh6HMPfxigWM2rCL6i/view",
        linkText: "Check out a demo here!",
    },
    {
        title: "Get Around Campus",
        badge: "Full Stack Web Application",
        text: "Navigation web app for 10 different Ontario Universities. Built with data from OpenStreetMap.org and Dijkstra's algorithm to compute shortest path between any two locations on any selected campus.",
        url: "https://adrianom29.pythonanywhere.com/",
        linkText: "Check it out here!",
    },
    {
        title: "Portfolio Website",
        badge: "Full Stack Website",
        text: "This website you are currently on! Built with JavaScript, HTML, and CSS with React.js. Consists of work experience, projects, personal achievements, and various methods of contact.",
    },
]

const work = [
    {
        role: "Recreation Facility Receptionist",
        org: "City of Richmond Hill",
        date: "Jun 2025 - Present:",
        points: [
            "Processed all transactions, including registrations and payments, with high accuracy using the POS system.",
            "Facilitated weekly program registrations for participants while maintaining accurate customer and program information to ensure smooth operations.",
        ],
    },
    {
        role: "Private Math Tutor",
        org: "Self Employed",
        date: "Oct 2024 - Present:",
        points: [
            "Delivered structured and concise instructions to students from grades 9-12 focusing on heightening critical thinking skills",
            "Developed communication skills by adapting to varying learning styles, utilizing different teaching strategies",
        ],
    },
    {
        role: "Swimming Instructor",
        org: "City of Vaughan",
        date: "Jan 2022 - Jan 2024:",
        points: [
            "Developed leadership skills by conducting classes following lesson plans while maintaining engagement for classes ranging from 1-10 students.",
            "Worked in a team of 5 other counselors to organize group activities while maintaining a safe environment for group sizes of over 20 campers.",
        ],
    },
]

const RESUME_URL = "https://docs.google.com/document/d/1CsCU_q_aSyDNgRjfYsdRR8ujCtYHWNTwkmiJl0lzMmA/edit?tab=t.0"

/* ---------- Page ---------- */

function Home() {
    return (
        <>
            {/* HERO */}
            <section className="hero">
                <div className="hero-copy">
                        <h1 className="hero-title">
                            I'm <span className="accent-text">Adriano Mancuso</span>
                        </h1>
                        <p className="hero-sub">
                            Computer Science at York University · Full stack software development
                        </p>
                        <div className="hero-actions">
                            <a className="btn btn-primary" href="#projects">
                                View Projects <ChevronIcon />
                            </a>
                            <Link className="btn btn-ghost" to="/contact-me">Contact Me</Link>
                            <a className="btn btn-ghost" href={RESUME_URL} target="_blank" rel="noreferrer">
                                <FileIcon /> Resume
                            </a>
                        </div>
                        <div className="hero-social">
                            <a href="https://github.com/adrianom29" target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
                            <a href="https://www.linkedin.com/in/adriano-mancuso-934156327/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
                        </div>
                </div>
            </section>

            {/* ABOUT */}
            <Section id="about" index="01" title="About Me">
                <Reveal>
                    <p className="about-text">
                        Hello! My name is Adriano Mancuso and I am interested in an internship opportunity for the Winter 2027 and Summer 2027 terms.
                        I am searching for a role where I can be challenged and given an opportunity to use and grow my existing skills while creating new ones. I am excited
                        to gain valuable industry knowledge from experienced team members. I am in my third year of my undergraduate honors degree studying Computer Science
                        at York University. I have a passion for software development and have plenty of experience with full stack projects which includes building this very
                        website. You can find multiple ways to reach me in the <Link to="/contact-me">Contact Me</Link> page in the header.
                    </p>
                </Reveal>
            </Section>

            {/* EDUCATION */}
            <Section id="education" index="02" title="Education:">
                <div className="grid grid-2">
                    {education.map((e, i) => (
                        <Reveal key={e.title} delay={i * 90}>
                            <Card className="pad">
                                <h3 className="card-title">{e.title}</h3>
                                {e.lines && e.lines.map((l) => <p key={l} className="card-text">{l}</p>)}
                                {e.text && <p className="card-text">{e.text}</p>}
                            </Card>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* SKILLS */}
            <Section id="skills" index="03" title="Skills:">
                <div className="grid grid-2">
                    {skills.map((s, i) => (
                        <Reveal key={s.title} delay={(i % 2) * 90}>
                            <Card className="pad">
                                <h3 className="card-title">{s.title}</h3>
                                <p className="card-text">{s.text}</p>
                            </Card>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* PROJECTS */}
            <Section id="projects" index="04" title="Projects:">
                <div className="grid grid-2">
                    {projects.map((p, i) => (
                        <Reveal key={p.title} delay={(i % 2) * 90}>
                            <Card className="pad project">
                                <h3 className="card-title">{p.title}</h3>
                                <p className="subtitle">{p.badge}</p>
                                <p className="card-text">{p.text}</p>
                                {p.url && (
                                    <a className="card-link" href={p.url} target="_blank" rel="noreferrer">
                                        {p.linkText} <ArrowIcon />
                                    </a>
                                )}
                            </Card>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* WORK */}
            <Section id="experience" index="05" title="Work Experience:">
                <div className="timeline">
                    {work.map((w, i) => (
                        <Reveal key={w.role} delay={i * 90} className="tl-item">
                            <span className="tl-dot" />
                            <Card className="pad">
                                <h3 className="card-title">{w.role}</h3>
                                <p className="subtitle">{w.org}</p>
                                <p className="tl-date">{w.date}</p>
                                <ul className="points">
                                    {w.points.map((pt) => <li key={pt}>{pt}</li>)}
                                </ul>
                            </Card>
                        </Reveal>
                    ))}
                </div>
            </Section>
        </>
    )
}

export default Home
