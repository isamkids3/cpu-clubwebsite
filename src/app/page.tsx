export default function Home() {
  const activities = [
    {
      tag: "01",
      title: "Workshops",
      text: "Weekly hands-on sessions: web, AI, Python, algorithms.",
    },
    {
      tag: "02",
      title: "Hackathons",
      text: "Build something wild in 24 hours with your team.",
    },
    {
      tag: "03",
      title: "Competitions",
      text: "Train for coding contests and climb the leaderboard.",
    },
    {
      tag: "04",
      title: "Projects",
      text: "Ship real projects together and grow your portfolio.",
    },
  ];

  return (
    <main className="cpu-home">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Play:wght@400;700&family=Zen+Dots&display=swap');

        .cpu-home {
          --cpu-bg: oklch(0.12 0.01 150);
          --cpu-fg: oklch(0.95 0.02 150);
          --cpu-card: oklch(0.16 0.015 150);
          --cpu-primary: oklch(0.86 0.25 145);
          --cpu-muted: oklch(0.70 0.04 150);
          --cpu-border: oklch(0.86 0.25 145 / 18%);
          --cpu-glow: 0 0 24px oklch(0.86 0.25 145 / 45%);
          min-height: 100vh;
          color: var(--cpu-fg);
          background-color: var(--cpu-bg);
          background-image:
            linear-gradient(var(--cpu-border) 1px, transparent 1px),
            linear-gradient(90deg, var(--cpu-border) 1px, transparent 1px);
          background-size: 48px 48px;
          font-family: "Play", sans-serif;
        }

        .cpu-home * { box-sizing: border-box; }
        .cpu-home a { text-decoration: none; }
        .cpu-container { width: min(100% - 3rem, 72rem); margin-inline: auto; }

        

        .cpu-hero { padding-block: 5rem 6rem; }
        .cpu-eyebrow {
          margin: 0 0 1.5rem;
          color: var(--cpu-primary);
          font-size: .85rem;
          letter-spacing: .3em;
        }
        .cpu-hero h1 {
          margin: 0;
          font: clamp(3rem, 8vw, 6rem)/1.15 "Zen Dots", sans-serif;
          letter-spacing: -.04em;
        }
        .cpu-highlight {
          color: var(--cpu-primary);
          text-shadow: var(--cpu-glow);
        }
        .cpu-intro {
          max-width: 38rem;
          margin-top: 2rem;
          color: var(--cpu-muted);
          font-size: 1.125rem;
          line-height: 1.8;
        }
        .cpu-actions { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 2.5rem; }
        .cpu-button {
          display: inline-block;
          padding: .85rem 1.75rem;
          border: 1px solid var(--cpu-primary);
          border-radius: .25rem;
          font-weight: 700;
          transition: transform .2s, box-shadow .2s;
        }
        .cpu-button:hover { transform: translateY(-2px); box-shadow: var(--cpu-glow); }
        .cpu-button-primary {
          color: var(--cpu-bg);
          background: var(--cpu-primary);
          box-shadow: var(--cpu-glow);
        }
        .cpu-button-outline { color: var(--cpu-primary); background: transparent; }

        .cpu-stats {
          border-block: 1px solid var(--cpu-border);
          background: color-mix(in oklch, var(--cpu-card) 60%, transparent);
        }
        .cpu-stats-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 2rem;
          padding-block: 4rem;
        }
        .cpu-stat-number {
          color: var(--cpu-primary);
          font: clamp(2.5rem, 5vw, 3.25rem) "Zen Dots", sans-serif;
          text-shadow: var(--cpu-glow);
        }
        .cpu-stat-label { margin-top: .5rem; color: var(--cpu-muted); }
        .cpu-stat-title {  display: block;  color: var(--cpu-primary); font: 1.5rem "Zen Dots", sans-serif;  text-shadow: var(--cpu-glow);
        }

        .cpu-stat-label {
         margin-top: .75rem;
         color: var(--cpu-muted);
         line-height: 1.7;
        }
        .cpu-section { padding-block: 6rem; }
        .cpu-section-title {
          margin: 0;
          font: clamp(2rem, 4vw, 2.5rem) "Zen Dots", sans-serif;
        }
        .cpu-activity-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5rem;
          margin-top: 3rem;
        }
        .cpu-card {
          padding: 2rem;
          border: 1px solid var(--cpu-border);
          border-radius: .25rem;
          background: var(--cpu-card);
          transition: border-color .25s, box-shadow .25s, transform .25s;
        }
        .cpu-card:hover {
          border-color: var(--cpu-primary);
          box-shadow: var(--cpu-glow);
          transform: translateY(-2px);
        }
        .cpu-card-tag { color: var(--cpu-primary); font-size: .875rem; }
        .cpu-card h3 {
          margin: .75rem 0 0;
          font: 1.5rem "Zen Dots", sans-serif;
        }
        .cpu-card p { margin: .75rem 0 0; color: var(--cpu-muted); line-height: 1.7; }

        .cpu-join { padding-top: 0; padding-bottom: 6rem; }
        .cpu-join-card { padding: 4rem 1.5rem; text-align: center; }
        .cpu-join-card h2 {
          margin: 0;
          font: clamp(2rem, 5vw, 3rem) "Zen Dots", sans-serif;
        }
        .cpu-join-card p { margin: 1rem auto 0; max-width: 26rem; color: var(--cpu-muted); }
        .cpu-join-card .cpu-button { margin-top: 2rem; }

        

        @media (max-width: 700px) {
          .cpu-container { width: min(100% - 2rem, 72rem); }
          .cpu-hero { padding-block: 4rem 5rem; }
          .cpu-stats-grid { grid-template-columns: 1fr; gap: 1.75rem; padding-block: 3rem; }
          .cpu-activity-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 420px) {
          .cpu-eyebrow { letter-spacing: .18em; font-size: .72rem; }
        }
      `}</style>

      

      <section className="cpu-container cpu-hero">
        <p className="cpu-eyebrow">&gt; COMPUTER SCIENCE CLUB_</p>
        <h1>
          Computer<br />
          <span className="cpu-highlight">Programming</span>
          <br />
          Unplugged
        </h1>
        <p className="cpu-intro">
          We are the core of campus tech. Learn to code, build projects, and
          compete with people who love computers as much as you do.
        </p>
        <div className="cpu-actions">
          <a className="cpu-button cpu-button-primary" href="#join">Join CPU</a>
          <a className="cpu-button cpu-button-outline" href="#activities">Explore</a>
        </div>
      </section>

      

<section id="about" className="cpu-stats">
  <div className="cpu-container cpu-stats-grid">
    <div className="cpu-stat">
      <span className="cpu-stat-title">Code Together</span>
      <p className="cpu-stat-label">
        Collaborative repos, shared ideas and real-world projects.
      </p>
    </div>

    <div className="cpu-stat">
      <span className="cpu-stat-title">Level Up</span>
      <p className="cpu-stat-label">
        Hands-on workshops, technical sharing and continuous learning.
      </p>
    </div>

    <div className="cpu-stat">
      <span className="cpu-stat-title">Community</span>
      <p className="cpu-stat-label">
        Like-minded members, industry talks and meaningful connections.
      </p>
    </div>
  </div>
</section>


      <section id="activities" className="cpu-container cpu-section">
        <h2 className="cpu-section-title">
          What we <span className="cpu-highlight">do</span>
        </h2>
        <div className="cpu-activity-grid">
          {activities.map((activity) => (
            <article className="cpu-card" key={activity.tag}>
              <span className="cpu-card-tag">[{activity.tag}]</span>
              <h3>{activity.title}</h3>
              <p>{activity.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="join" className="cpu-container cpu-section cpu-join">
        <div className="cpu-card cpu-join-card">
          <h2>
            Ready to <span className="cpu-highlight">boot up</span>?
          </h2>
          <p>No experience needed. Just curiosity.</p>
          <a className="cpu-button cpu-button-primary" href="#join">
            Become a member
          </a>
        </div>
      </section>

      
    </main>
  );
}
