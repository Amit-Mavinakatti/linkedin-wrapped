

function LinkedInBrandMark() {
  return (
    <svg className="rs-linkedin-mark" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="4" fill="#0A66C2" />
            <path fill="#fff" d="M7.1 9.2H4.5v8.3h2.6V9.2ZM5.8 8.1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM19.5 12.8c0-2.5-1.3-3.8-3.2-3.8-1.5 0-2.1.8-2.5 1.3V9.2h-2.6v8.3h2.6v-4.1c0-1.1.2-2.2 1.6-2.2s1.5 1.3 1.5 2.3v4h2.6v-4.7Z" />
    </svg>
  );
}

const THEMES = {
  editorial: { bg: "#101713", panel: "#1b2921", accent: "#d9ff68", second: "#8bd3a5", ink: "#f5f4e9", muted: "#9eafa3" },
  midnight: { bg: "#111020", panel: "#211d3a", accent: "#b8a6ff", second: "#6bd6ed", ink: "#f8f5ff", muted: "#aaa5c8" },
  minimal: { bg: "#f0eee5", panel: "#dedfd3", accent: "#244b3b", second: "#91a98c", ink: "#18271e", muted: "#68766c" },
  electric: { bg: "#1a101e", panel: "#332039", accent: "#ff91c8", second: "#9b7aff", ink: "#fff2fa", muted: "#c4a9bb" }
};

const fmt = value => Number(value || 0).toLocaleString("en-IN");
const compact = value => new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1
}).format(Number(value || 0));

const percent = value => {
  if (typeof value === "string") {
    const parsed = Number(value.replace("%", "").replace(/,/g, "").trim());
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return Number(value || 0);
};

function SceneFrame({ scene, index, total, settings, children }) {
  const theme = THEMES[settings.template] || THEMES.editorial;

  return (
    <article
      className={`react-story theme-${settings.template || "editorial"} scene-${scene}`}
      style={{
        "--story-bg": theme.bg,
        "--story-panel": theme.panel,
        "--story-accent": theme.accent,
        "--story-second": theme.second,
        "--story-ink": theme.ink,
        "--story-muted": theme.muted
      }}
      data-story-scene={scene}
    >
      <div className="story-grid-bg" />
      <div className="story-glow story-glow-one" />
      <div className="story-glow story-glow-two" />

      <header className="react-story-top">
        <span className="react-story-brand"><i /><LinkedInBrandMark /> LINKEDIN WRAPPED / 2026</span>
        <span>EDITION_2026</span>
      </header>

      <div className="react-story-content">
        {children}
      </div>

      <footer className="react-story-footer">
        <span>YOUR YEAR. YOUR GROWTH. YOUR STORY.</span>
        <span>{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
      </footer>
    </article>
  );
}

function SectionLabel({ children }) {
  return <div className="rs-section-label"><span />{children}</div>;
}

function Cover({ data, settings }) {
  const availableMetrics = {
    impressions: { label: "TOTAL IMPRESSIONS", value: compact(data.impressions), code: "01", note: "IDEAS IN MOTION" },
    engagements: { label: "TOTAL ENGAGEMENTS", value: compact(data.engagements), code: "02", note: "CONVERSATIONS STARTED" },
    followers: { label: "TOTAL FOLLOWERS", value: compact(data.followers), code: "03", note: "COMMUNITY BUILT" },
    newFollowers: { label: "NEW FOLLOWERS", value: compact(data.newFollowers), code: "04", note: "NEW CONNECTIONS" },
    rate: { label: "ENGAGEMENT RATE", value: data.rate == null ? "—" : `${data.rate}%`, code: "05", note: "RESONANCE, NOT JUST REACH" }
  };

  const selected = (settings.metrics || ["impressions", "engagements", "followers"])
    .filter(id => availableMetrics[id]);

  const metrics = selected.map(id => ({
    id,
    ...availableMetrics[id]
  }));

  const columns = metrics.length <= 2 ? metrics.length : metrics.length <= 4 ? 2 : 3;

  return (
    <div className="rs-cover">
      <div className="rs-cover-topline">
        <span>THE CREATOR YEARBOOK / ANNUAL EDITION</span>
        <span>2026</span>
      </div>

      <div className="rs-cover-title">
        <span className="rs-cover-linkedin"><LinkedInBrandMark />LINKEDIN</span>
        <strong>WRAPPED<span>®</span></strong>
        <div className="rs-cover-edition">YOUR 2026 PROFESSIONAL STORY</div>
      </div>

      <div className="rs-cover-identity">
        <div className="rs-cover-rule" />
        <span className="rs-cover-presented">THIS YEAR BELONGED TO</span>
        <h2>{settings.name || "Your name"}</h2>
        <p>{settings.headline || "A year of creating, connecting and growing."}</p>
      </div>

      <div className="rs-cover-data-heading">
        <span>YOUR YEAR IN NUMBERS</span>
        <span>ANALYTICS / {String(metrics.length).padStart(2, "0")}</span>
      </div>

      <div
        className={`rs-cover-metrics rs-cover-count-${metrics.length}`}
        style={{ "--cover-columns": columns }}
      >
        {metrics.length ? metrics.map(metric => (
          <div className="rs-metric" key={metric.id}>
            <div className="rs-metric-top">
              <span>METRIC_{metric.code}</span>
              <span>2026</span>
            </div>
            <span className="rs-metric-label">{metric.label}</span>
            <strong>{metric.value}</strong>
            <span className="rs-metric-note">{metric.note}</span>
            <div className="rs-metric-line" />
          </div>
        )) : (
          <div className="rs-cover-empty">
            SELECT YOUR ANALYTICS TO BUILD YOUR YEAR IN REVIEW.
          </div>
        )}
      </div>

      <div className="rs-cover-manifesto">
        <span>SHOWED UP.</span><i /><span>SHARED IDEAS.</span><i /><span>MADE AN IMPACT.</span>
      </div>

      <div className="rs-cover-end">
        <span>ONE YEAR.</span>
        <span>COUNTLESS CONNECTIONS.</span>
        <span>YOUR STORY.</span>
      </div>

      <div className="rs-cover-website">
        <span>TRY YOURS AT</span>
        <strong>https://linkedin-wrapped-self.vercel.app</strong>
      </div>
    </div>
  );
}
function Reach({ data }) {
  const rows = (data.trends || []).slice(-30);
  const values = rows.map(row => Number(row.impressions || 0));
  const max = Math.max(1, ...values);

  return (
    <div className="rs-reach">
      <SectionLabel>01 / THE WORLD SAW YOU</SectionLabel>
      <h1>YOUR REACH<br /><span>TRAVELLED.</span></h1>

      <div className="rs-reach-visual">
        <div className="rs-reach-rings">
          <div /><div /><div /><div />
          {Array.from({ length: 36 }, (_, i) => (
            <i key={i} style={{ "--orbit-index": i }} />
          ))}
          <div className="rs-reach-total">
            <strong>{compact(data.impressions)}</strong>
            <span>TOTAL IMPRESSIONS</span>
          </div>
        </div>
        <div className="rs-reach-aside">
          <span>YOUR IDEAS</span>
          <strong>OUT THERE.</strong>
          <p>Every impression was an opportunity to be discovered.</p>
          <code>reach.expand()</code>
        </div>
      </div>

      <div className="rs-chart-heading">
        <SectionLabel>YOUR REACH, OVER TIME</SectionLabel>
        <span>IMPRESSIONS / PERIOD</span>
      </div>

      <div className="rs-reach-chart">
        {values.length > 1 ? values.map((value, i) => (
          <div key={i} style={{ height: `${Math.max(4, value / max * 100)}%` }} />
        )) : <p>Not enough trend data to plot a timeline.</p>}
      </div>
      <div className="rs-chart-caption"><span>EARLIER</span><span>RECENT</span></div>
    </div>
  );
}

function Engagement({ data }) {
  const rows = (data.trends || []).slice(-24);
  const values = rows.length
    ? rows.map(row => Number(row.engagements || 0))
    : (data.topPosts || []).slice(0, 24).map(post => Number(post.value || 0));
  const max = Math.max(1, ...values);

  return (
    <div className="rs-engagement">
      <SectionLabel>02 / THE CONVERSATION</SectionLabel>
      <h1>YOU STARTED<br /><span>SOMETHING.</span></h1>

      <div className="rs-engagement-hero">
        <div>
          <span>TOTAL ENGAGEMENTS</span>
          <strong>{fmt(data.engagements)}</strong>
          <small>REACTIONS / COMMENTS / SHARES / SAVES</small>
        </div>
        <div className="rs-engagement-symbol">↗</div>
      </div>

      <div className="rs-engagement-lower">
        <div className="rs-bars-panel">
          <SectionLabel>INTERACTION FREQUENCY</SectionLabel>
          <div className="rs-tall-bars">
            {values.length ? values.map((value, i) => (
              <i key={i} style={{ height: `${Math.max(3, value / max * 100)}%` }} />
            )) : <p>No engagement trend data available.</p>}
          </div>
          <div className="rs-chart-caption"><span>ACTIVITY</span><span>TIME →</span></div>
        </div>

        {data.rate != null && (
          <div className="rs-rate-stamp">
            <span>ENGAGEMENT RATE</span>
            <strong>{data.rate}%</strong>
            <small>OF YOUR REACH</small>
            <div>RATE_ANALYSIS / 01</div>
          </div>
        )}
      </div>

      <p className="rs-scene-quote">Every interaction added to the story.</p>
    </div>
  );
}

function Growth({ data }) {
  let rows = (data.followerTrends || []).slice(-36);
  let values = rows.map(row => Number(row.totalFollowers ?? row.followers ?? 0));

  if (values.length && values.every(value => !value)) {
    const startingFollowers = Math.max(0, data.followers - data.newFollowers);
    values = rows.map((row, index) =>
      startingFollowers + rows
        .slice(0, index + 1)
        .reduce((sum, item) => sum + Number(item.newFollowers || 0), 0)
    );
  }

  if (values.length < 2) {
    values = [Math.max(0, data.followers - data.newFollowers), data.followers];
  }

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);

  return (
    <div className="rs-growth">
      <SectionLabel>03 / THE PEOPLE WHO STAYED</SectionLabel>
      <h1>YOUR<br /><span>COMMUNITY.</span></h1>

      <div className="rs-growth-number">
        <span>TOTAL FOLLOWERS</span>
        <strong>{fmt(data.followers)}</strong>
        <code>community.current_size</code>
      </div>

      <div className="rs-growth-graph">
        <div className="rs-graph-label"><span>FOLLOWER GROWTH</span><span>YEAR / 2026</span></div>
        <div className="rs-graph-area">
          <div className="rs-graph-grid"><i /><i /><i /><i /></div>
          <svg viewBox="0 0 1000 300" preserveAspectRatio="none" role="img" aria-label="Follower growth trend">
            <defs>
              <linearGradient id="growthFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--story-accent)" stopOpacity=".32" />
                <stop offset="100%" stopColor="var(--story-accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points={`0,300 ${values.map((v, i) => `${i / Math.max(1, values.length - 1) * 1000},${270 - ((v - min) / range) * 235}`).join(" ")} 1000,300`} fill="url(#growthFill)" />
            <polyline
              points={values.map((v, i) => `${i / Math.max(1, values.length - 1) * 1000},${270 - ((v - min) / range) * 235}`).join(" ")}
              fill="none"
              stroke="var(--story-accent)"
              strokeWidth="6"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <div className="rs-chart-caption"><span>START</span><span>NOW</span></div>
      </div>

      <div className="rs-growth-footer">
        <div><span>NEW FOLLOWERS</span><strong>+{fmt(data.newFollowers)}</strong></div>
        <p>A community built one connection at a time.</p>
      </div>
    </div>
  );
}

function Audience({ data }) {
  const groups = [
    { title: "AUDIENCE", rows: data.demographics?.audience || [] },
    { title: "CONTENT", rows: data.demographics?.content || [] }
  ];
  const hasRows = groups.some(group => group.rows.length);

  return (
    <div className="rs-audience">
      <SectionLabel>04 / THE PEOPLE BEHIND THE NUMBERS</SectionLabel>
      <h1>WHO'S IN<br /><span>YOUR WORLD?</span></h1>

      {hasRows ? (
        <div className="rs-audience-groups">
          {groups.map(group => group.rows.length > 0 && (
            <section key={group.title}>
              <SectionLabel>{group.title} / BREAKDOWN</SectionLabel>
              {group.rows.slice(0, 4).map((item, index) => {
                const pct = percent(item.percentage);
                return (
                  <div className="rs-audience-row" key={`${group.title}-${index}`}>
                    <div><strong>{item.category || item.value || "Audience segment"}</strong><span>{pct ? `${pct}%` : item.value || ""}</span></div>
                    <div className="rs-audience-track"><i style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} /></div>
                  </div>
                );
              })}
            </section>
          ))}
        </div>
      ) : (
        <div className="rs-audience-empty">
          <span>DATASET / DEMOGRAPHICS</span>
          <strong>YOUR NETWORK<br />IS MORE THAN<br />A NUMBER.</strong>
          <p>Your export did not include demographic breakdowns. Your story is still worth telling.</p>
        </div>
      )}

      <div className="rs-audience-note">A network is more than a number.</div>
    </div>
  );
}

function BestPost({ data }) {
  const posts = (data.topPosts || []).slice(0, 3);
  const best = posts[0];

  return (
    <div className="rs-best">
      <SectionLabel>05 / YOUR WORK, OUT IN THE WORLD</SectionLabel>
      <h1>THE POST<br /><span>THAT ROSE.</span></h1>

      {best ? (
        <>
          <div className="rs-best-feature">
            <div className="rs-best-top"><span>TOP PERFORMING POST</span><span>01 / 03</span></div>
            <div className="rs-best-orbit">↗</div>
            <strong>{fmt(best.value)}</strong>
            <span>ENGAGEMENTS</span>
            {best.publishedDate && <small>PUBLISHED / {String(best.publishedDate)}</small>}
            <code>post.performance = exceptional;</code>
          </div>

          <div className="rs-best-ranking">
            <SectionLabel>THE LEADERBOARD</SectionLabel>
            {posts.map((post, index) => (
              <div className="rs-best-row" key={index}>
                <span>0{index + 1}</span>
                <div><strong>{fmt(post.value)}</strong><small>ENGAGEMENTS</small></div>
                <div className="rs-best-track"><i style={{ width: `${Math.max(0, Number(post.value || 0) / Math.max(1, Number(best.value || 0)) * 100)}%` }} /></div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="rs-audience-empty">
          <span>POST_ANALYTICS / EMPTY</span>
          <strong>YOUR NEXT<br />BREAKTHROUGH.</strong>
          <p>No ranked top-post data was present in this export.</p>
        </div>
      )}
      <p className="rs-scene-quote">One idea can travel further than you imagine.</p>
    </div>
  );
}

function Closing({ settings }) {
  return (
    <div className="rs-closing">
      <SectionLabel>THE STORY CONTINUES</SectionLabel>
      <div className="rs-closing-art">
        <div className="rs-closing-ring ring-one" />
        <div className="rs-closing-ring ring-two" />
        <div className="rs-closing-ring ring-three" />
        <span>2026</span>
      </div>

      <div className="rs-closing-title">
        <span>THIS WAS</span>
        <strong>CHAPTER<br /><em>ONE.</em></strong>
      </div>

      <h2>{settings.name || "Your name"}</h2>
      <p>Keep creating. Keep connecting. Keep growing.</p>

      <div className="rs-closing-cta">
        <span>YOUR NEXT CHAPTER STARTS NOW</span>
        <strong>MAKE IT COUNT<span>.</span></strong>
        <code>git commit -m "next chapter"</code>
      </div>
    </div>
  );
}

const renderers = {
  cover: Cover,
  reach: Reach,
  engagement: Engagement,
  growth: Growth,
  audience: Audience,
  bestPost: BestPost,
  closing: Closing
};

export default function StoryScene({ scene, data, settings, index = 0, total = 7 }) {
  const Renderer = renderers[scene] || Cover;

  return (
    <SceneFrame scene={scene} index={index} total={total} settings={settings}>
      <Renderer data={data} settings={settings} />
    </SceneFrame>
  );
}
