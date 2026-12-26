import Image from "next/image";
import Clip from "@/components/Clip";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Nav from "@/components/Nav";
import ScribbleName from "@/components/ScribbleName";
import Sketch from "@/components/Sketch";
import profile from "@/data/profile.json";
import experience from "@/data/experience.json";
import projects from "@/data/projects.json";
import background from "@/data/background.json";

// Heading on top, then a grid that fills the page
function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="content" tabIndex={-1} className="page">
        <header className="intro">
          <div className="masthead">
            <ScribbleName />
            <Image src="/marcos-cutout.webp" alt="Marcos Cisneros" width={700} height={949} sizes="320px" className="portrait" priority />
          </div>
          <div>
            <p className="summary">{profile.summary}</p>
            <ul className="contact">
              <li><a href={profile.resume}><Icon name="resume" />Resume (PDF)</a></li>
              <li><a href={`mailto:${profile.email}`}><Icon name="email" />{profile.email}</a></li>
              <li><a href={`tel:+1${profile.phone.replace(/-/g, "")}`}><Icon name="phone" />{profile.phone}</a></li>
              <li><a href={profile.linkedin}><Icon name="linkedin" />LinkedIn</a></li>
              <li><a href={profile.github}><Icon name="github" />GitHub</a></li>
            </ul>
            <dl className="facts">
              {profile.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <Section id="experience" title="Experience">
          <div className="grid-2 jobs">
            {experience.map((job) => (
              <article key={job.org}>
                <h3>{job.role}, {job.org}</h3>
                <p className="muted">{job.period}, {job.place}</p>
                <ul className="bullets">
                  {job.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid-2 projects">
            {projects.map((p) => (
              <article key={p.id} id={p.id} className="project">
                <div className="project-head">
                  <Sketch name={p.id} />
                  <div>
                    <h3>{p.title}</h3>
                    <p className="muted">{p.period}</p>
                  </div>
                </div>
                {p.clip && <Clip name={p.id} {...p.clip} />}
                <div className="project-text">
                  <p>{p.description}</p>
                  <p className="muted">{p.tech}</p>
                  {p.links.length > 0 && (
                    <p className="links">
                      {p.links.map((l) => (
                        // the hidden title tells screen readers which project it is
                        <a key={l.href} href={l.href}>
                          {l.label}<span className="sr-only">, {p.title}</span>
                        </a>
                      ))}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="grid-3">
            {background.skills.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <div className="grid-3">
            <div>
              <h3>B.S. Computer Engineering</h3>
              <p>University of Notre Dame</p>
              <p className="muted">May 2027, Notre Dame, IN</p>
            </div>
            <div>
              <h3>Coursework</h3>
              <p>{background.coursework}</p>
            </div>
            <div>
              <h3>Awards and activities</h3>
              <p>{background.awards}</p>
              <p>{background.activities}</p>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
