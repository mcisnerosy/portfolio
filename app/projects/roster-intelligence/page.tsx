import Nav from "@/components/Nav";

function PageBadge({ label }: { label: string }) {
  return (
    <span
      className="text-xs font-bold uppercase tracking-widest px-2 py-1 rounded"
      style={{
        backgroundColor: "rgba(174,145,66,0.12)",
        color: "var(--gold-text)",
        border: "1px solid var(--gold)",
      }}
    >
      {label}
    </span>
  );
}

function StatCallout({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="border-l-4 pl-4" style={{ borderColor: "var(--gold)" }}>
      <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-0.5">
        {label}
      </p>
      <p className="text-2xl font-extrabold" style={{ color: "var(--navy)" }}>
        {value}
      </p>
      <p className="text-sm text-gray-500">{sub}</p>
    </div>
  );
}

export default function RosterIntelligencePage() {
  return (
    <>
      <Nav />
      <main className="pt-14">
        {/* Page Header */}
        <section
          style={{ backgroundColor: "var(--navy)" }}
          className="py-16 md:py-24"
        >
          <div className="max-w-5xl mx-auto px-6">
            <a
              href="/#projects"
              className="text-sm font-semibold uppercase tracking-wider transition-colors"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              ← Back to Projects
            </a>
            <p className="section-label mt-6" style={{ color: "var(--gold)" }}>
              Tool · College Football Recruiting
            </p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mt-2 mb-4">
              Depth and Discovery
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl">
              The CFB Roster Intelligence Tool, a live web app covering all 134
              FBS programs
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="https://roster-intelligence-tool.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Live Demo →
              </a>
              <a
                href="/Cisneros_CFB_Tool_Writeup.pdf"
                download
                className="btn-outline"
              >
                Writeup
              </a>
              <a
                href="/Cisneros_CFB_Tool_Technical.pdf"
                download
                className="btn-outline"
              >
                Technical Docs
              </a>
              <a
                href="/Cisneros_CFB_Tool_Process.pdf"
                download
                className="btn-outline"
              >
                Build Process
              </a>
              <a
                href="https://github.com/mcisnerosy/roster-intelligence-tool"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                GitHub →
              </a>
            </div>
          </div>
        </section>

        {/* Intro + Pages 1–2 */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="max-w-3xl space-y-16">

              {/* What I Built and Why */}
              <div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  What I Built and Why
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    As a Recruiting Intern with Notre Dame Football, I noticed
                    that staff have systems for tracking rosters and recruits,
                    but connecting current depth gaps to available recruits in
                    the national pool means jumping between multiple platforms. I
                    wanted one tool that handled that workflow end to end.
                  </p>
                  <p>
                    The CFB Roster Intelligence Tool lets any FBS program track
                    roster depth, surface recruiting gaps, explore the national
                    recruit pool, and benchmark recruiting strategy against
                    competitor programs. It pulls real-time data from the College
                    Football Data API, processes it with pandas, and renders
                    everything through a Streamlit interface deployed on
                    Streamlit Cloud. It works for all 134 FBS programs.
                  </p>
                </div>
                <div className="mt-6 flex gap-8">
                  <StatCallout
                    label="Coverage"
                    value="134"
                    sub="FBS programs supported"
                  />
                  <StatCallout
                    label="Structure"
                    value="4 Pages"
                    sub="One per analyst question"
                  />
                </div>
              </div>

              {/* Choosing the Data Source */}
              <div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  Choosing the Data Source
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    247Sports and Rivals require paid licenses, and the ESPN API
                    is undocumented. The College Football Data API is free, well
                    documented, and covers FBS rosters back to 2014. The trade
                    off is around 70% roster coverage, since walk-ons and some
                    transfers do not have CFBD profiles. I documented that limit
                    on every page rather than hiding it.
                  </p>
                  <p>
                    Before writing any UI, I ran a data validation script to
                    check field names, coverage, and position label formats. That
                    step caught the most important technical problem in the
                    project, which I get into below.
                  </p>
                </div>
                <div className="mt-6 flex gap-8">
                  <StatCallout
                    label="Source"
                    value="CFBD API"
                    sub="Free, documented, rosters back to 2014"
                  />
                  <StatCallout
                    label="Roster Coverage"
                    value="~70%"
                    sub="Disclosed on every page"
                  />
                </div>
              </div>

              {/* Page 1 */}
              <div>
                <div className="mb-4">
                  <PageBadge label="Page 1" />
                </div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  Roster Depth Dashboard
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    The first question a recruiting analyst asks during a cycle
                    is where the roster is thin right now. Page 1 shows current
                    scholarship depth by position, organized by unit, with a year
                    selector covering 2021 to 2024 for historical comparison.
                  </p>
                  <p>
                    Each position is color coded against thresholds built from
                    FBS roster construction logic. A team needs at minimum two
                    scholarship quarterbacks to run practice safely, and six
                    offensive linemen to cover five starters plus a backup at
                    each spot. When a position hits critical, an alert panel
                    appears above the tables with a button that jumps straight to
                    recruit discovery with that position pre-populated.
                  </p>
                </div>
                <figure className="mt-6">
                  <img
                    src="/roster-intelligence-page1.png"
                    alt="Roster Depth Dashboard showing Notre Dame 2024 scholarship depth by position with health status indicators"
                    className="w-full rounded-md border border-gray-200"
                  />
                  <figcaption className="mt-3 text-xs text-center text-gray-500 italic">
                    Figure 1: Roster Depth Dashboard, position health status and depth counts for Notre Dame, 2024.
                  </figcaption>
                </figure>
              </div>

              {/* Page 2 */}
              <div>
                <div className="mb-4">
                  <PageBadge label="Page 2" />
                </div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  Position Deep Dive
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Page 2 shows the full player table for a selected position,
                    including transfer portal history. I pull portal data from
                    2021 to 2024, match it against current roster players, and
                    flag anyone who transferred in or out with the year and
                    origin or destination displayed inline, formatted like
                    Transfer In, Duke to Notre Dame, 2024.
                  </p>
                  <p>
                    Below the table is a horizontal bar chart comparing headcount
                    against whatever competitor programs the user selects. The
                    competitor multiselect lives on the page itself, not the
                    sidebar, because Page 2 and Page 4 answer different questions
                    and a user might want a different set of competitors on each.
                  </p>
                </div>
                <figure className="mt-6">
                  <img
                    src="/roster-intelligence-page2.png"
                    alt="Position Deep Dive showing LS roster table with portal history and headcount comparison bar chart against peer programs"
                    className="w-full rounded-md border border-gray-200"
                  />
                  <figcaption className="mt-3 text-xs text-center text-gray-500 italic">
                    Figure 2: Position Deep Dive, player table with portal history and headcount vs. competitor programs.
                  </figcaption>
                </figure>
              </div>

            </div>
          </div>
        </section>

        {/* The Position Label Problem */}
        <section
          style={{ backgroundColor: "#f8f9fb" }}
          className="py-16 md:py-24"
        >
          <div className="max-w-5xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="section-label">The Core Technical Problem</p>
              <h2 className="section-title">The Position Label Mismatch</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  CFBD uses different position labels for recruiting data versus
                  roster data. Recruiting records use labels like OT, IOL, EDGE,
                  and APB. Roster records use OL, DL, and RB. Without a mapping
                  layer, filtering by position on the Recruit Discovery page
                  returns zero results for most positions.
                </p>
                <p>
                  The fix is a dictionary called RECRUIT_POSITION_MAP that
                  translates each standard position group to all of its
                  equivalent CFBD recruiting labels. Page 3 filters using .isin()
                  against that map. Page 4 uses a reversed version to group
                  recruiting records back into standard position groups before
                  charting. Catching this during the validation step, before
                  building the UI, saved significant rework.
                </p>
              </div>
              <div
                className="mt-8 p-5 rounded-md border border-gray-200 bg-white text-sm leading-relaxed font-mono"
                style={{ color: "var(--navy)" }}
              >
                <p className="mb-2">OL &rarr; OT, OG, IOL, C, OL</p>
                <p className="mb-2">DL &rarr; DT, DE, EDGE, DL, WDE, SDE</p>
                <p className="mb-2">RB &rarr; RB, APB, FB</p>
                <p>LB &rarr; LB, ILB, OLB, WLB, MLB</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pages 3–4 + decisions + reflection */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="max-w-3xl space-y-16">

              {/* Page 3 */}
              <div>
                <div className="mb-4">
                  <PageBadge label="Page 3" />
                </div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  Recruit Discovery
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Page 3 answers who is available nationally to fill the gap.
                    You filter the national recruit pool by position, class year,
                    star rating, and commitment status. The position filter runs
                    through the mapping layer described above, so it returns
                    actual results instead of empty tables.
                  </p>
                  <p>
                    Below the results is a choropleth map showing uncommitted
                    recruit density by state. The first version used dots at
                    state centroids, but California with twelve recruits showed
                    twelve dots stacked in one spot, which is not useful. A
                    choropleth fills each state by recruit count so geographic
                    distribution reads at a glance. Hovering a state shows the top
                    three recruits by composite rating.
                  </p>
                </div>
                <figure className="mt-6">
                  <img
                    src="/roster-intelligence-page3.png"
                    alt="Recruit Discovery choropleth map showing uncommitted recruit density by state with hover tooltip listing top recruits"
                    className="w-full rounded-md border border-gray-200"
                  />
                  <figcaption className="mt-3 text-xs text-center text-gray-500 italic">
                    Figure 3: Recruit Discovery, uncommitted recruit density by state. Hovering shows the top three recruits by composite rating.
                  </figcaption>
                </figure>
              </div>

              {/* Page 4 */}
              <div>
                <div className="mb-4">
                  <PageBadge label="Page 4" />
                </div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  Recruiting Class Composition
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    The last question is whether a program is recruiting the right
                    positions relative to its competitors. Page 4 compares 2023 to
                    2025 recruiting class data across the selected team and up to
                    four competitors, split into three tabs: raw headcount by
                    position, average star rating by position, and a gap analysis
                    chart.
                  </p>
                  <p>
                    The gap analysis computes the selected team count minus the
                    mean competitor count at each position. Positive bars use the
                    team brand color, negative bars are red. The headcount and
                    star rating tabs answer what a program did. The delta view
                    answers how that compares to everyone else, which is the
                    question that actually drives a decision.
                  </p>
                </div>
                <figure className="mt-6">
                  <img
                    src="/roster-intelligence-page4.png"
                    alt="Recruiting Class Composition chart comparing recruits signed by position across Arizona, Auburn, Air Force, and Bowling Green for 2023–2025"
                    className="w-full rounded-md border border-gray-200"
                  />
                  <figcaption className="mt-3 text-xs text-center text-gray-500 italic">
                    Figure 4: Recruiting Class Composition, headcount by position across selected programs, 2023–2025.
                  </figcaption>
                </figure>
              </div>

              {/* Technical Decisions */}
              <div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  Technical Decisions Worth Discussing
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    <strong style={{ color: "var(--navy)" }}>Caching.</strong>{" "}
                    Without caching, Page 4 makes up to 15 sequential API calls on
                    every interaction. Every API call uses @st.cache_data with a
                    one-hour TTL, since CFBD data updates at most once per day. The
                    first load fetches from the API and everything after is instant
                    within the session.
                  </p>
                  <p>
                    <strong style={{ color: "var(--navy)" }}>
                      Separating UI from data logic.
                    </strong>{" "}
                    The recruiting class API calls live in recruiting_data.py, not
                    app.py. That means I can test the data pipeline without running
                    the Streamlit interface, and app.py stays focused on rendering.
                  </p>
                  <p>
                    <strong style={{ color: "var(--navy)" }}>
                      Validating team names.
                    </strong>{" "}
                    CFBD naming differs from common usage for around ten programs.
                    It is App State, not Appalachian State, and NC State, not North
                    Carolina State. I wrote a test script that hits the roster
                    endpoint for all 134 names and reports which return empty,
                    rather than discovering a broken team when someone selects it
                    in the app.
                  </p>
                  <p>
                    <strong style={{ color: "var(--navy)" }}>
                      Team color system.
                    </strong>{" "}
                    Every FBS program has a hardcoded primary brand hex color, so
                    the selected team and its competitors get their actual colors
                    in charts. Michigan versus Ohio State shows maize and scarlet,
                    not generic grey bars.
                  </p>
                </div>
              </div>

              {/* What Broke Along the Way */}
              <div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  What Broke Along the Way
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    The portal endpoint was the first thing to fix. I started with
                    /transferportal, which returned empty for every year. The
                    correct endpoint is /player/portal, found by adding a temporary
                    debug expander that printed the raw API response.
                  </p>
                  <p>
                    The portal matching logic came next. My first version collected
                    every name from every portal entry and checked whether a roster
                    player appeared anywhere in that set. That produces false
                    positives for players who share a name with someone who
                    transferred elsewhere, and it loses direction and year.
                    Filtering entries down to only those involving the selected
                    team, then building a structured lookup with direction and
                    year, fixed both problems.
                  </p>
                  <p>
                    A shared PLOTLY_LAYOUT dictionary unpacked into every chart
                    broke whenever a key in the shared dict also appeared in an
                    individual chart call, raising a TypeError for multiple values.
                    Removing yaxis and margin from the shared dict and letting each
                    chart own its axis config fixed it.
                  </p>
                </div>
              </div>

              {/* What I Took From This Project */}
              <div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  What I Took From This Project
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    The visualization decisions were the most valuable part. The
                    choropleth versus the dot map, horizontal versus vertical bars
                    for competitor comparisons, the gap chart as a delta view
                    rather than side-by-side raw numbers. Each one required
                    thinking through what question the chart is actually answering
                    before picking a format.
                  </p>
                  <p>
                    Constraining the scope early kept the build focused. I defined
                    four questions a recruiting analyst would actually ask during a
                    cycle and made each one a page. Every feature idea got
                    evaluated against those four questions before it went in.
                  </p>
                </div>
              </div>

              {/* What Comes Next */}
              <div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  What Comes Next
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  This project pushed me toward learning R next. Python was the
                  right tool here, but for the statistical modeling work I want to
                  do in sports analytics, R has depth worth investing in. The
                  longer vision, if internal data was in scope, would be connecting
                  the tool to program-specific data and adding a RAG-based
                  component that suggests recruits in real time for projected
                  future roster gaps. The public CFBD data gets you far, and
                  combining historical analysis with forward-looking
                  recommendations is where something like this becomes operationally
                  useful.
                </p>
              </div>

              {/* Bottom links */}
              <div
                className="flex flex-wrap gap-4 pt-6"
                style={{ borderTop: "1px solid #e5e7eb" }}
              >
                <a
                  href="https://roster-intelligence-tool.streamlit.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Live Demo →
                </a>
                <a
                  href="/Cisneros_CFB_Tool_Writeup.pdf"
                  download
                  className="btn-outline"
                >
                  Writeup
                </a>
                <a
                  href="/Cisneros_CFB_Tool_Technical.pdf"
                  download
                  className="btn-outline"
                >
                  Technical Docs
                </a>
                <a
                  href="/Cisneros_CFB_Tool_Process.pdf"
                  download
                  className="btn-outline"
                >
                  Build Process
                </a>
                <a
                  href="https://github.com/mcisnerosy/roster-intelligence-tool"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  GitHub →
                </a>
                <a href="/#projects" className="btn-outline">
                  ← Back to Projects
                </a>
              </div>

            </div>
          </div>
        </section>
      </main>

      <footer
        className="text-center py-6 text-xs"
        style={{
          backgroundColor: "var(--navy)",
          color: "rgba(255,255,255,0.5)",
        }}
      >
        © {new Date().getFullYear()} Marcos Cisneros · Notre Dame &apos;27
      </footer>
    </>
  );
}
