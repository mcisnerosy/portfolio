export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <div>
            <p className="section-label">About</p>
            <h2 className="section-title">Who I Am</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed text-base">
              <p>
                I&apos;m a senior Computer Engineering student at the University
                of Notre Dame (Class of 2027) and a Questbridge Scholar. I grew
                up in Springdale, AR and took my passion to South Bend.
              </p>
              <p>
                I&apos;m a software engineer focused on building production systems
                and AI-integrated tools, from cloud monitoring services to
                full-stack web applications. I&apos;m particularly drawn to AI
                engineering, where I care as much about controlling cost and
                keeping decisions with real consequences in deterministic code
                as I do about what the model itself can do.
              </p>
              <p>
                As a Recruiting Intern with Notre Dame Football, I manage
                databases, coordinate operations, and evaluate film.
                But my broader focus is software engineering: shipping systems
                that are secure, well-tested, and built to last past the
                first release.
              </p>
              <p>
                Whether it&apos;s a monitoring pipeline, a customer-facing feature,
                or an AI-driven workflow, I care about technical depth. Not just
                wiring tools together, but understanding the tradeoffs well
                enough to know when something will break.
              </p>
            </div>
          </div>

          {/* Stats / callouts */}
          <div className="space-y-6">
            {[
              {
                label: "Institution",
                value: "University of Notre Dame",
                sub: "B.S. Computer Engineering · Class of 2027",
              },
              {
                label: "Scholarships & Awards",
                value: "Questbridge Scholar, LULAC Scholar",
                sub: "Springdale High School Valedictorian",
              },
              {
                label: "Current Role",
                value: "Notre Dame Football Recruiting Intern",
                sub: "Recruiting Operations, Fall 2023–Present",
              },
              {
                label: "From",
                value: "Springdale, AR",
                sub: null,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="border-l-4 pl-4"
                style={{ borderColor: "var(--gold)" }}
              >
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-0.5">
                  {item.label}
                </p>
                <p
                  className="font-bold text-base"
                  style={{ color: "var(--navy)" }}
                >
                  {item.value}
                </p>
                {item.sub && (
                  <p className="text-sm text-gray-500">{item.sub}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
