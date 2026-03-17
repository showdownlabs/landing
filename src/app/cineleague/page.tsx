import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "CineLeague — Partnership Overview | Showdown Labs",
  description:
    "CineLeague: private leagues for awards-season predictions. Co-branded leagues, audience activation, and content integration opportunities for strategic partners.",
};

const GOLD = "#B5931A";

const geoData = [
  { city: "NYC metro", pct: 35, width: "100%" },
  { city: "LA metro", pct: 24, width: "68%" },
  { city: "Chicago", pct: 12, width: "34%" },
  { city: "Other", pct: 29, width: "20%" },
];

export default function CineLeague() {
  return (
    <main
      className={`${playfair.variable} ${dmSans.variable}`}
      style={styles.main}
    >
      <style>{responsiveCSS}</style>

      <div style={styles.wrap}>
        {/* Hero */}
        <div style={styles.hero}>
          <div style={styles.eyebrow}>Partnership Overview — March 2026</div>
          <h1 className="cl-hero-title" style={styles.heroTitle}>
            Every office has
            <br />
            an Oscar pool.
            <br />
            <span style={{ color: GOLD }}>We built the app.</span>
          </h1>
          <p style={styles.heroSub}>
            CineLeague replaces the Google Sheet your coworkers pass around
            every awards season. Private leagues, live leaderboards, bragging
            rights with people you actually know — across the Oscars, Emmys,
            BAFTAs, Golden Globes, and SAGs.
          </p>
          <div style={styles.divider} />
          <div style={styles.tagline}>
            cineleague.app &nbsp;&middot;&nbsp; iOS &nbsp;&middot;&nbsp; Android
            &nbsp;&middot;&nbsp; Web &nbsp;&middot;&nbsp; Showdown Labs LLC
          </div>
        </div>

        {/* Differentiator */}
        <div className="cl-diff" style={styles.diff}>
          <div style={{ flex: 1 }}>
            <div style={styles.diffLabel}>Not this</div>
            <div style={styles.diffVal}>
              <strong style={styles.diffStrong}>
                Anonymous prediction markets.
              </strong>{" "}
              Betting against strangers on probability. Financial stakes, no
              social layer.
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={styles.diffLabel}>This</div>
            <div style={styles.diffVal}>
              <strong style={styles.diffStrong}>
                Competing with people you know.
              </strong>{" "}
              Friend groups, coworkers, film communities. Bragging rights over
              money, every time.
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="cl-stats-grid" style={styles.statsGrid}>
          <div style={styles.stat}>
            <div style={{ ...styles.statNum, color: GOLD }}>513</div>
            <div style={styles.statLabel}>Ceremony-night DAU</div>
            <div style={styles.statSub}>10x the prior week average</div>
          </div>
          <div style={styles.stat}>
            <div style={styles.statNum}>89%</div>
            <div style={styles.statLabel}>Ballot completion</div>
            <div style={styles.statSub}>Users who started, finished</div>
          </div>
          <div style={styles.stat}>
            <div style={styles.statNum}>7m 52s</div>
            <div style={styles.statLabel}>Avg session, Oscar night</div>
            <div style={styles.statSub}>2m 43s median at peak hour</div>
          </div>
          <div style={styles.stat}>
            <div style={{ ...styles.statNum, color: GOLD }}>4.3x</div>
            <div style={styles.statLabel}>Ballots per user</div>
            <div style={styles.statSub}>Multi-league behavior</div>
          </div>
        </div>

        {/* Two-column: Growth loop + Geography */}
        <div className="cl-two-col" style={styles.twoCol}>
          <div style={styles.card}>
            <div style={styles.cardTitle}>How the growth loop works</div>
            <div style={styles.accentBar} />
            {[
              {
                text: "Seed users arrive",
                detail:
                  "via Reddit, social, or partner channels — 136 signups for the 98th Academy Awards",
              },
              {
                text: "They create leagues",
                detail:
                  "and invite friends — 79 league invite shares, 320 deeplink opens on Oscar night alone",
              },
              {
                text: "Ceremony night spikes engagement",
                detail:
                  "— 513 DAU, 590 sessions, 783 category expansions, 235 competitor profile views",
              },
              {
                text: "Results drive sharing",
                detail:
                  "— 19% D1 retention, 57 users returned the morning after to check standings",
              },
            ].map((item, i) => (
              <div key={i} style={styles.loopItem}>
                <div style={styles.loopNum}>{i + 1}</div>
                <div style={styles.loopText}>
                  <strong style={{ fontWeight: 500 }}>{item.text}</strong>{" "}
                  <span style={styles.loopDetail}>{item.detail}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.card}>
            <div style={styles.cardTitle}>Audience geography</div>
            <div style={styles.accentBar} />
            <div style={{ marginTop: 8 }}>
              {geoData.map((g) => (
                <div key={g.city} style={styles.geoRow}>
                  <div style={styles.geoCity}>{g.city}</div>
                  <div style={styles.geoBarWrap}>
                    <div
                      style={{ ...styles.geoBar, width: g.width }}
                    />
                  </div>
                  <div style={styles.geoVal}>{g.pct}%</div>
                </div>
              ))}
            </div>
            <div style={styles.divider} />
            <div style={styles.geoNote}>
              Top 3 metro areas account for over 70% of ceremony-night activity.
              Dense urban film audiences self-select.
            </div>
          </div>
        </div>

        {/* Partnership opportunities */}
        <div style={{ ...styles.card, marginBottom: 24 }}>
          <div style={{ ...styles.cardTitle, marginBottom: 12 }}>
            Partnership opportunities
          </div>
          <div className="cl-opp-grid" style={styles.oppGrid}>
            <div style={styles.oppItem}>
              <div style={styles.oppHead}>Co-branded leagues</div>
              <div style={styles.oppBody}>
                Your audience creates leagues under your brand. Native promotion
                inside an experience they already love.
              </div>
            </div>
            <div style={styles.oppItem}>
              <div style={styles.oppHead}>Audience activation</div>
              <div style={styles.oppBody}>
                Turn passive awards-season readers into active competitors.
                CineLeague drives 7m+ sessions on ceremony night.
              </div>
            </div>
            <div style={styles.oppItem}>
              <div style={styles.oppHead}>Content integration</div>
              <div style={styles.oppBody}>
                Prediction data from real users. Live leaderboards. Built-in
                story angles before and after every ceremony.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <div style={styles.footerLeft}>
            98th Academy Awards — first live event data &nbsp;&middot;&nbsp;
            Emmy Awards expansion: September 2026
          </div>
          <div style={styles.footerRight}>
            Alfonso &middot; cineleague.app
          </div>
        </div>
      </div>
    </main>
  );
}

const responsiveCSS = `
  @media (max-width: 580px) {
    .cl-stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
    .cl-two-col { grid-template-columns: minmax(0, 1fr) !important; }
    .cl-opp-grid { grid-template-columns: minmax(0, 1fr) !important; }
    .cl-hero-title { font-size: 28px !important; }
    .cl-diff { flex-direction: column !important; gap: 16px !important; }
  }
`;

const styles: Record<string, React.CSSProperties> = {
  main: {
    minHeight: "100vh",
    padding: "48px 20px 24px",
    background: "#0b1020",
    color: "#eaf0ff",
  },
  wrap: {
    fontFamily: "var(--font-dm-sans), ui-sans-serif, system-ui, sans-serif",
    maxWidth: 780,
    margin: "0 auto",
  },

  /* Hero */
  hero: {
    border: "0.5px solid rgba(255,255,255,0.14)",
    borderRadius: 18,
    padding: "48px 40px 32px",
    marginBottom: 24,
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "rgba(234,240,255,0.6)",
    marginBottom: 16,
  },
  heroTitle: {
    fontFamily:
      "var(--font-playfair), 'Playfair Display', serif",
    fontSize: 40,
    fontWeight: 700,
    lineHeight: 1.15,
    color: "#eaf0ff",
    margin: "0 0 16px",
  },
  heroSub: {
    fontSize: 15,
    color: "rgba(234,240,255,0.8)",
    fontWeight: 300,
    maxWidth: 520,
    lineHeight: 1.7,
    marginBottom: 32,
  },
  divider: {
    height: 0.5,
    background: "rgba(255,255,255,0.14)",
    margin: "24px 0",
  },
  tagline: {
    fontSize: 13,
    color: "rgba(234,240,255,0.6)",
  },

  /* Differentiator */
  diff: {
    background: "rgba(255,255,255,0.06)",
    borderRadius: 12,
    padding: "16px 20px",
    marginBottom: 24,
    display: "flex",
    gap: 32,
  },
  diffLabel: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "rgba(234,240,255,0.6)",
    marginBottom: 4,
  },
  diffVal: {
    fontSize: 13,
    color: "rgba(234,240,255,0.8)",
    lineHeight: 1.5,
  },
  diffStrong: {
    fontWeight: 500,
    color: "#eaf0ff",
  },

  /* Stats */
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: 12,
    marginBottom: 24,
  },
  stat: {
    background: "rgba(255,255,255,0.06)",
    borderRadius: 12,
    padding: "20px 16px",
  },
  statNum: {
    fontFamily:
      "var(--font-playfair), 'Playfair Display', serif",
    fontSize: 32,
    fontWeight: 700,
    color: "#eaf0ff",
    lineHeight: 1,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: "rgba(234,240,255,0.8)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },
  statSub: {
    fontSize: 11,
    color: "rgba(234,240,255,0.6)",
    marginTop: 4,
  },

  /* Two-col layout */
  twoCol: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr)",
    gap: 24,
    marginBottom: 24,
  },
  card: {
    border: "0.5px solid rgba(255,255,255,0.14)",
    borderRadius: 18,
    padding: 24,
    background: "#0b1020",
  },
  cardTitle: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    color: "rgba(234,240,255,0.6)",
    marginBottom: 16,
  },
  accentBar: {
    width: 32,
    height: 3,
    background: GOLD,
    borderRadius: 2,
    marginBottom: 16,
  },

  /* Growth loop */
  loopItem: {
    display: "flex",
    gap: 12,
    alignItems: "flex-start",
    marginBottom: 16,
  },
  loopNum: {
    width: 24,
    height: 24,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.06)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: 500,
    color: "rgba(234,240,255,0.8)",
    flexShrink: 0,
    marginTop: 1,
  },
  loopText: {
    fontSize: 14,
    color: "#eaf0ff",
    lineHeight: 1.5,
  },
  loopDetail: {
    color: "rgba(234,240,255,0.8)",
    fontSize: 13,
  },

  /* Geography */
  geoRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  geoCity: {
    fontSize: 13,
    color: "#eaf0ff",
    width: 80,
    flexShrink: 0,
  },
  geoBarWrap: {
    flex: 1,
    height: 4,
    background: "rgba(255,255,255,0.06)",
    borderRadius: 2,
  },
  geoBar: {
    height: 4,
    borderRadius: 2,
    background: GOLD,
  },
  geoVal: {
    fontSize: 12,
    color: "rgba(234,240,255,0.8)",
    width: 32,
    textAlign: "right",
    flexShrink: 0,
  },
  geoNote: {
    fontSize: 12,
    color: "rgba(234,240,255,0.8)",
    lineHeight: 1.6,
  },

  /* Partnership opportunities */
  oppGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 12,
  },
  oppItem: {
    border: "0.5px solid rgba(255,255,255,0.14)",
    borderRadius: 12,
    padding: 16,
  },
  oppHead: {
    fontSize: 13,
    fontWeight: 500,
    color: "#eaf0ff",
    marginBottom: 4,
  },
  oppBody: {
    fontSize: 12,
    color: "rgba(234,240,255,0.8)",
    lineHeight: 1.5,
  },

  /* Footer */
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 16,
    borderTop: "0.5px solid rgba(255,255,255,0.14)",
    marginTop: 24,
    flexWrap: "wrap",
    gap: 8,
  },
  footerLeft: {
    fontSize: 12,
    color: "rgba(234,240,255,0.6)",
  },
  footerRight: {
    fontSize: 12,
    color: "rgba(234,240,255,0.8)",
  },
};
