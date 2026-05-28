const workflowSteps = [
  {
    label: "1",
    title: "Unload the job",
    text: "Tap once. Speak for 30 seconds or type rough notes in plain words.",
  },
  {
    label: "2",
    title: "Check the draft",
    text: "KnockOff Mate turns messy notes into a simple job summary you can edit.",
  },
  {
    label: "3",
    title: "Make the quote",
    text: "Generate an editable quote draft with GST support. Nothing is sent for you.",
  },
];

const safetyPoints = [
  "AI marks uncertain details for checking.",
  "Photos stay as job attachments first.",
  "Quotes and invoices need human confirmation.",
  "Every transcript and draft remains editable.",
];

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <nav className="nav" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="KnockOff Mate home">
            <span className="brandMark">KM</span>
            <span>KnockOff Mate</span>
          </a>
          <a className="navLink" href="#early-access">
            Early access
          </a>
        </nav>

        <div className="heroGrid" id="top">
          <div className="heroCopy">
            <p className="eyebrow">Built for Australian tradies</p>
            <h1 id="hero-title">Turn rough job notes into quote drafts.</h1>
            <p className="heroText">
              KnockOff Mate helps tired field workers capture the job now, clean it
              up later, and stay in control before anything becomes official.
            </p>
            <div className="heroActions" aria-label="Primary actions">
              <a className="primaryAction" href="#early-access">
                Get early access
              </a>
              <a className="secondaryAction" href="#workflow">
                See workflow
              </a>
            </div>
          </div>

          <div className="heroVisual" aria-label="Preview of a mobile job capture screen">
            <img
              src="/hero-capture.png"
              alt="Phone preview showing a simple tradie job capture note"
            />
          </div>

          <div className="trustStrip" aria-label="Product principles">
            <span>No auto-send</span>
            <span>Editable drafts</span>
            <span>Low-confidence flags</span>
          </div>
        </div>
      </section>

      <section className="problem sectionBand" aria-labelledby="problem-title">
        <div className="sectionInner twoColumn">
          <div>
            <p className="sectionKicker">The real problem</p>
            <h2 id="problem-title">The job is fresh. The worker is cooked.</h2>
          </div>
          <p className="sectionLead">
            Details get lost between the driveway, the ute, the next call, and
            the end of the day. KnockOff Mate is not trying to run the business. It
            is trying to catch the job before it disappears.
          </p>
        </div>
      </section>

      <section className="workflow" id="workflow" aria-labelledby="workflow-title">
        <div className="sectionInner">
          <p className="sectionKicker">Capture first, structure later</p>
          <h2 id="workflow-title">One small workflow, no dashboard maze.</h2>
          <div className="stepGrid">
            {workflowSteps.map((step) => (
              <article className="stepCard" key={step.label}>
                <span className="stepNumber">{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="safety sectionBand" aria-labelledby="safety-title">
        <div className="sectionInner safetyGrid">
          <div>
            <p className="sectionKicker">Human control stays on</p>
            <h2 id="safety-title">AI helps. It does not quietly decide.</h2>
            <p className="sectionLead">
              The product is designed around recovery from mistakes: transcripts
              are visible, drafts are editable, and uncertain items are called
              out before they reach a quote or invoice.
            </p>
          </div>
          <ul className="safetyList" aria-label="Safety features">
            {safetyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="earlyAccess" id="early-access" aria-labelledby="access-title">
        <div className="sectionInner accessPanel">
          <div>
            <p className="sectionKicker">Phase 1 prototype</p>
            <h2 id="access-title">We are starting with raw job capture.</h2>
            <p>
              Voice notes, typed notes, transcript cleanup, editable job drafts,
              and saved jobs. Quotes come after the capture loop feels solid.
            </p>
          </div>
          <form className="accessForm" aria-label="Early access signup">
            <label htmlFor="email">Work email or phone</label>
            <div className="formRow">
              <input
                id="email"
                name="email"
                type="text"
                placeholder="you@example.com"
                autoComplete="email"
              />
              <button type="submit">Join list</button>
            </div>
            <p className="formNote">No spam. No fake AI magic. Just field testing.</p>
          </form>
        </div>
      </section>
    </main>
  );
}
