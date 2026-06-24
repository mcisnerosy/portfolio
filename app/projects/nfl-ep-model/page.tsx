import Nav from "@/components/Nav";

const decisionTable = [
  { situation: "4th and 1, own 25", go: "2.439", punt: "-4.804", fg: "-3.882", best: "Go" },
  { situation: "4th and 1, midfield", go: "2.460", punt: "-4.804", fg: "-1.616", best: "Go" },
  { situation: "4th and 1, opp 15", go: "2.429", punt: "-4.810", fg: "1.684", best: "Go" },
  { situation: "4th and 2, midfield", go: "1.866", punt: "-4.804", fg: "-1.616", best: "Go" },
  { situation: "4th and 5, own 40", go: "0.080", punt: "-4.804", fg: "-2.592", best: "Go" },
  { situation: "4th and 5, opp 35", go: "0.073", punt: "-4.763", fg: "-0.210", best: "Go" },
  { situation: "4th and 10, own 35", go: "-2.687", punt: "-4.804", fg: "-2.903", best: "Go" },
  { situation: "4th and 10, midfield", go: "-2.818", punt: "-4.804", fg: "-1.616", best: "FG" },
  { situation: "4th and 10, opp 30", go: "-2.855", punt: "-4.862", fg: "0.271", best: "FG" },
];

function PhaseBadge({ label }: { label: string }) {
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

export default function NflEpModelPage() {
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
              Case Study · NFL Analytics
            </p>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mt-2 mb-4">
              Building an NFL Expected Points Model From Scratch
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl">
              An NFL Expected Points model built from scratch, and the
              validation failure that explains its biggest limitation
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="/Cisneros_EP_Model_Writeup.pdf"
                download
                className="btn-primary"
              >
                Writeup
              </a>
              <a
                href="/Cisneros_EP_Model_Technical.pdf"
                download
                className="btn-outline"
              >
                Technical Docs
              </a>
              <a
                href="/Cisneros_EP_Model_Process.pdf"
                download
                className="btn-outline"
              >
                Build Process
              </a>
              <a
                href="https://github.com/mcisnerosy/nfl-ep-model"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                GitHub →
              </a>
            </div>
          </div>
        </section>

        {/* Intro + Phases 1-3 */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="max-w-3xl space-y-16">

              {/* Why I Built This */}
              <div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  Why I Built This
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Expected Points is the foundation most football analytics
                    work sits on top of: EPA, win probability, fourth down
                    decision tools. I wanted to build one from scratch rather
                    than pulling nflfastR&apos;s pre-built ep column, because
                    understanding how the labels get derived and where a model
                    like this breaks matters more to me than having a clean
                    number to point at.
                  </p>
                  <p>
                    This case study covers the methodology, the results, and a
                    limitation I found during validation that I think is more
                    interesting than if everything had worked cleanly the first
                    time.
                  </p>
                </div>
              </div>

              {/* The Data */}
              <div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  The Data
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    I pulled three seasons of play-by-play data (2021-2023)
                    using nfl_data_py, which sources from the nflverse
                    repository. After filtering to scrimmage plays only, runs
                    and passes with a valid down and field position, I had
                    106,386 plays to work with.
                  </p>
                  <p>
                    I trained on 2021-2022 and held out 2023 entirely for
                    validation. This is a temporal split rather than random
                    k-fold. Plays within a game are correlated: same teams,
                    same weather, same game script. A random split lets the
                    model see future game context during training, which makes
                    validation performance look better than it would in actual
                    deployment.
                  </p>
                </div>
                <div className="mt-6 flex gap-8">
                  <StatCallout
                    label="Scrimmage Plays"
                    value="106,386"
                    sub="From 149,021 raw plays, 2021-2023"
                  />
                  <StatCallout
                    label="Validation Split"
                    value="Temporal"
                    sub="Train 2021-22, validate on 2023 alone"
                  />
                </div>
              </div>

              {/* Phase 1 */}
              <div>
                <div className="mb-4">
                  <PhaseBadge label="Phase 1" />
                </div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  Deriving the Outcome Variable
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    This was the part I cared most about getting right, because
                    nflfastR&apos;s ep column doesn&apos;t show you how the
                    labels were built. I derived next_score directly from the
                    raw data: computed the score change on every play from the
                    offense&apos;s perspective, classified each score change
                    into one of six outcomes, then for every play scanned
                    forward through the rest of the game to find the next
                    scoring event and assigned that as the label.
                  </p>
                  <p>
                    A bug surfaced here that&apos;s worth mentioning because
                    it&apos;s a pandas-specific trap. A column ended up stored
                    as a StringArray, which represents missing values as
                    pd.NA. My initial null check used is not None, which
                    returns True for pd.NA since it isn&apos;t Python&apos;s
                    None. Every play was getting mislabeled with the very next
                    play&apos;s event instead of the actual next score.
                    Switching to pd.isna() fixed it. It&apos;s the kind of bug
                    that produces a model that trains and runs without errors
                    but learns the wrong thing entirely, and it wouldn&apos;t
                    have shown up until validation.
                  </p>
                </div>
              </div>

              {/* Phase 2 */}
              <div>
                <div className="mb-4">
                  <PhaseBadge label="Phase 2" />
                </div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  Feature Engineering
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Nine features went into the final model: down, one-hot
                    encoded with 1st down as the reference category, since the
                    jump from 2nd to 3rd down changes play-calling in a way a
                    linear encoding can&apos;t represent. Yards to go,
                    log-transformed before scaling, since the difference
                    between 1 and 5 yards to go matters more than the
                    difference between 15 and 20. Field position, both linear
                    and squared terms, plus a binary red zone flag, since
                    touchdown probability rises sharply inside the 20 and a
                    single linear term can&apos;t capture that without help.
                  </p>
                  <p>
                    I excluded quarter as a feature after an early version
                    showed it dominating feature importance at roughly 44 times
                    the gain of the field position term. It was acting as a
                    proxy for game script rather than contributing real
                    signal, and it was suppressing the field position signal
                    the model actually needed.
                  </p>
                </div>
                <div className="mt-6 flex gap-8">
                  <StatCallout
                    label="Feature Set"
                    value="9 Features"
                    sub="Down, distance, field position, score, time"
                  />
                  <StatCallout
                    label="Quarter Excluded"
                    value="44x"
                    sub="Gain over field position, acted as game-script proxy"
                  />
                </div>
              </div>

              {/* Phase 3 */}
              <div>
                <div className="mb-4">
                  <PhaseBadge label="Phase 3" />
                </div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  Model Training
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    I trained two models and compared them on validation
                    log-loss: multinomial logistic regression and XGBoost.
                    XGBoost won, but by a smaller margin than I expected going
                    in. That tells me the features I chose carry most of the
                    linear signal already, since logistic regression got most
                    of the way there on its own. XGBoost&apos;s advantage shows
                    up mainly in no_score and off_fg predictions, where red
                    zone nonlinearity and field goal range interactions matter
                    more.
                  </p>
                </div>
                <div className="mt-6 flex gap-8">
                  <StatCallout
                    label="Logistic Regression"
                    value="0.9235"
                    sub="Validation log-loss"
                  />
                  <StatCallout
                    label="XGBoost (final)"
                    value="0.8979"
                    sub="Validation log-loss"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* The Flat Curve Problem */}
        <section
          style={{ backgroundColor: "#f8f9fb" }}
          className="py-16 md:py-24"
        >
          <div className="max-w-5xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="section-label">The Core Finding</p>
              <h2 className="section-title">Why the EP Curve Is Flat</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  When I compared my model&apos;s EP curve to nflfastR&apos;s,
                  mine was flat. Across the entire field, EP ranged about 0.2
                  points. nflfastR&apos;s curve has the slope you&apos;d
                  expect: roughly 6.0 near the opponent end zone, dropping to
                  near zero or negative near the offense&apos;s own end zone.
                </p>
              </div>
            </div>

            <figure className="mt-8 max-w-3xl">
              <img
                src="/ep-model-field-position.png"
                alt="EP by field position for a 1st and 10, tied game, second quarter situation, showing a nearly flat line around 4.7 to 5.0 expected points across the entire field"
                className="w-full rounded-md border border-gray-200"
              />
              <figcaption className="mt-3 text-xs text-center text-gray-500 italic">
                Figure 1: EP by field position, 1st and 10, tied, 2nd quarter. The model holds near 4.7 to 5.0 points everywhere on the field.
              </figcaption>
            </figure>

            <div className="max-w-3xl mt-10">
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  The cause traces back to the outcome variable itself. I
                  defined next_score as the next scoring event of the entire
                  game, not the current drive. A team punting from their own 1
                  can still get labeled off_td if their defense gets a stop and
                  their offense scores three drives later. At the game level,
                  current field position has limited predictive power over who
                  scores next, because so much football happens in between.
                  nflfastR&apos;s model includes drive context and
                  possession-adjusted features that close that gap. Mine
                  deliberately didn&apos;t, to keep the feature set small and
                  defensible, and that tradeoff is what produced the flat
                  curve.
                </p>
              </div>
            </div>

            <figure className="mt-8 max-w-3xl">
              <img
                src="/ep-model-curve-comparison.png"
                alt="Side by side comparison of EP by field position and down for the from-scratch model, which is flat around 5 points across all downs, against nflfastR, which slopes from about 6 points near the opponent end zone down to near zero in own territory"
                className="w-full rounded-md border border-gray-200"
              />
              <figcaption className="mt-3 text-xs text-center text-gray-500 italic">
                Figure 2: Our model versus nflfastR, EP by field position and down. nflfastR&apos;s drive-aware features produce the slope ours is missing.
              </figcaption>
            </figure>

            <div className="max-w-3xl mt-10 flex gap-8">
              <StatCallout
                label="MAE, Own Territory"
                value="4.047"
                sub="vs. nflfastR EP"
              />
              <StatCallout
                label="MAE, Red Zone"
                value="0.709"
                sub="Gap narrows near the goal line"
              />
            </div>
          </div>
        </section>

        {/* Validation detail + Phase 5 + reflection */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="max-w-3xl space-y-16">

              {/* Phase 4 cont'd: Calibration */}
              <div>
                <div className="mb-4">
                  <PhaseBadge label="Phase 4" />
                </div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  What Held Up: Calibration
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    The structural limitation lives in how EP aggregates
                    probabilities across field position, not in the individual
                    class predictions. Calibration curves broken out by field
                    position zone show off_fg tracking the diagonal closely in
                    opponent territory and the red zone, the zones where field
                    goal probability matters most for EP. off_td is
                    systematically overconfident across all zones: when the
                    model predicts 60% touchdown probability, it happens only
                    about 55% of the time.
                  </p>
                </div>
                <figure className="mt-6">
                  <img
                    src="/ep-model-calibration.png"
                    alt="Calibration curves for six outcome classes comparing logistic regression and XGBoost against a perfectly calibrated diagonal, with off_fg tracking closely and off_td showing overconfidence"
                    className="w-full rounded-md border border-gray-200"
                  />
                  <figcaption className="mt-3 text-xs text-center text-gray-500 italic">
                    Figure 3: Calibration curves on the 2023 validation set. off_fg tracks the diagonal well; off_td runs overconfident.
                  </figcaption>
                </figure>
              </div>

              {/* Phase 5 */}
              <div>
                <div className="mb-4">
                  <PhaseBadge label="Phase 5" />
                </div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  Fourth Down Application
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Despite the flat curve issue, the go-for-it and field goal
                    columns held up. Short yardage situations in opponent
                    territory were go-for-it positive across the board, and
                    field goals became the better option inside the
                    opponent&apos;s 35 as kick distance shortened. The punt
                    column is the one part of the output I don&apos;t trust,
                    and I say so directly in the project documentation rather
                    than smoothing over it. Because EP is nearly identical
                    across all field positions, the possession-change math
                    after a punt comes back at roughly -4.8 in every situation,
                    whether the punt is from the offense&apos;s own 25 or the
                    opponent&apos;s 40.
                  </p>
                </div>
                <figure className="mt-6">
                  <img
                    src="/ep-model-fourth-down-breakeven.png"
                    alt="Fourth down breakeven chart showing EP of going for it minus EP of punting by yard line, with separate lines for each distance to go, all comfortably above the breakeven line"
                    className="w-full rounded-md border border-gray-200"
                  />
                  <figcaption className="mt-3 text-xs text-center text-gray-500 italic">
                    Figure 4: EP(go) minus EP(punt) by yard line and distance. The go-for-it and field goal columns are reliable; punt comparisons are not.
                  </figcaption>
                </figure>

                <div className="overflow-x-auto mt-8">
                  <table className="w-full text-sm border border-gray-200 rounded-md overflow-hidden">
                    <thead>
                      <tr style={{ backgroundColor: "var(--navy)" }}>
                        <th className="text-left px-4 py-3 font-bold text-white">
                          Situation
                        </th>
                        <th className="text-left px-4 py-3 font-bold text-white">
                          EP Go
                        </th>
                        <th className="text-left px-4 py-3 font-bold text-white">
                          EP Punt
                        </th>
                        <th className="text-left px-4 py-3 font-bold text-white">
                          EP FG
                        </th>
                        <th
                          className="text-left px-4 py-3 font-bold"
                          style={{ color: "var(--gold)" }}
                        >
                          Best
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {decisionTable.map((row, i) => (
                        <tr
                          key={i}
                          className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                        >
                          <td className="px-4 py-3 font-medium text-gray-800">
                            {row.situation}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{row.go}</td>
                          <td className="px-4 py-3 text-gray-600">
                            {row.punt}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{row.fg}</td>
                          <td
                            className="px-4 py-3 font-bold"
                            style={{ color: "var(--navy)" }}
                          >
                            {row.best}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="text-xs text-gray-500 mt-3 italic">
                    Tied game, 1800 seconds remaining in the half. Punt column
                    shown for completeness but not reliable, see above.
                  </p>
                </div>
              </div>

              {/* What I'd Do Differently */}
              <div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  What I&apos;d Do Differently
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Two changes would fix the flat curve directly. Either
                    redefine next_score at the drive level instead of the game
                    level, which gives field position direct predictive power
                    but changes what EP means relative to the standard
                    definition used across the industry. Or keep the
                    game-level definition and add drive context features, like
                    current-drive yards per carry, completion percentage, and
                    time of possession, which would let the model separate
                    high-probability scoring drives from low-probability ones
                    at the same field position.
                  </p>
                  <p>
                    If I rebuilt this, I&apos;d compare against a reference EP
                    curve right after model training, before building anything
                    downstream of it. That would have caught the flat curve a
                    phase earlier and saved the rework in the fourth down
                    application.
                  </p>
                </div>
              </div>

              {/* What This Project Demonstrates */}
              <div>
                <h2
                  className="text-2xl font-bold mb-4"
                  style={{ color: "var(--navy)" }}
                >
                  What This Project Demonstrates
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  I can derive a labeled dataset from raw play-by-play data
                  without relying on a pre-built target variable, defend every
                  feature engineering decision with a reason rather than a
                  default, diagnose a structural problem in a model&apos;s
                  output back to its root cause in the data, and document a
                  limitation honestly instead of hiding it behind a
                  clean-looking result.
                </p>
              </div>

              {/* Bottom links */}
              <div
                className="flex flex-wrap gap-4 pt-6"
                style={{ borderTop: "1px solid #e5e7eb" }}
              >
                <a
                  href="/Cisneros_EP_Model_Writeup.pdf"
                  download
                  className="btn-primary"
                >
                  Writeup
                </a>
                <a
                  href="/Cisneros_EP_Model_Technical.pdf"
                  download
                  className="btn-outline"
                >
                  Technical Docs
                </a>
                <a
                  href="/Cisneros_EP_Model_Process.pdf"
                  download
                  className="btn-outline"
                >
                  Build Process
                </a>
                <a
                  href="https://github.com/mcisnerosy/nfl-ep-model"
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
