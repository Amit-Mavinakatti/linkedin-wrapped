import WrappedStudioPage from "./WrappedStudio.jsx";
import { useRef, useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  Tooltip, CartesianGrid
} from "recharts";
import {
  Eye, Heart, Users, Trophy, TrendingUp,
  Activity, ArrowUpRight, CalendarDays, Sparkles
} from "lucide-react";

const links = {
  linkedin: "https://www.linkedin.com/in/amitmd8/",
  github: "https://github.com/Amit-Mavinakatti",
  portfolio: "https://amit-mavinakatti.github.io/Amit-Portfolio-Website/"
};

function LinkedInIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM7.93 18.46H4.96V9.1h2.97v9.36ZM6.45 7.82a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.01 10.64h-2.96v-4.55c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.19-1.75 2.41v4.63H9.27V9.1h2.84v1.28h.04c.4-.75 1.36-1.53 2.8-1.53 3 0 3.55 1.97 3.55 4.54v5.07Z"/></svg>;
}

function LinkedInBrandMark() {
  return (
    <svg className="linkedin-brand-mark" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="4" fill="#0A66C2" />
            <path fill="#fff" d="M7.1 9.2H4.5v8.3h2.6V9.2ZM5.8 8.1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM19.5 12.8c0-2.5-1.3-3.8-3.2-3.8-1.5 0-2.1.8-2.5 1.3V9.2h-2.6v8.3h2.6v-4.1c0-1.1.2-2.2 1.6-2.2s1.5 1.3 1.5 2.3v4h2.6v-4.7Z" />
    </svg>
  );
}

function GithubIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.15 3.25 1.62.1-.73.4-1.23.72-1.51-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3.01 0 4.3-2.61 5.24-5.1 5.52.4.35.76 1.03.76 2.08v3.36c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>;
}

const stories = [
  { number: "01", title: "Your reach.", subtitle: "The world that found you.", symbol: "↗" },
  { number: "02", title: "Your voice.", subtitle: "The ideas you put out there.", symbol: "✳" },
  { number: "03", title: "Your people.", subtitle: "The connections that mattered.", symbol: "◎" },
  { number: "04", title: "Your evolution.", subtitle: "The person you became.", symbol: "↗" }
];


// --------------------------------------------------
// LINKEDIN WRAPPED — ANALYTICS DASHBOARD
// --------------------------------------------------

function formatMetric(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return "—";
  }
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 1
  }).format(Number(value));
}

function formatDate(value) {
  if (!value) return "Unknown";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function AnalyticsDashboard({ analytics }) {
  if (!analytics || !analytics.metrics) {
    return (
      <div className="analytics-unavailable">
        <Sparkles size={22} />
        <h3>Workbook inspected successfully</h3>
        <p>The analytics response is not available yet. The workbook inspection is preserved.</p>
      </div>
    );
  }

  const metrics = analytics.metrics;
  const trends = analytics.trends || [];
  const engagementPosts = analytics.topPostsByEngagements || analytics.topPosts || [];
  const impressionPosts = analytics.topPostsByImpressions || [];
  const audience = analytics.demographics?.audience || [];
  const content = analytics.demographics?.content || [];

  const cards = [
    { label: "TOTAL IMPRESSIONS", value: formatMetric(metrics.totalImpressions), icon: Eye, note: "From daily engagement records" },
    { label: "TOTAL ENGAGEMENTS", value: formatMetric(metrics.totalEngagements), icon: Heart, note: "From daily engagement records" },
    { label: "ENGAGEMENT RATE", value: metrics.engagementRate == null ? "—" : `${metrics.engagementRate}%`, icon: Activity, note: "Engagements ÷ impressions" },
    { label: "LATEST FOLLOWERS", value: formatMetric(metrics.latestFollowers), icon: Users, note: "Reported total in your workbook" }
  ];

  const chartData = trends.map((item, index) => ({
    ...item,
    label: formatDate(item.date),
    index
  }));

  const followerTrends = analytics.followerTrends || [];
  const totalNewFollowers = Number(metrics.newFollowers || 0);
  const startingFollowers = Math.max(
    0,
    Number(metrics.latestFollowers || 0) - totalNewFollowers
  );

  const followerChartData = followerTrends.reduce((result, item, index) => {
    const previousFollowers = result.length
      ? result[result.length - 1].cumulativeFollowers
      : startingFollowers;

    const cumulativeFollowers =
      previousFollowers + Number(item.newFollowers || 0);

    result.push({
      ...item,
      label: formatDate(item.date),
      cumulativeFollowers,
      index
    });

    return result;
  }, []);


  const peak = metrics.peakEngagementDay;
  const peakValue = peak ? formatMetric(peak.engagements) : "—";

  return (
    <motion.section
      className="analytics-dashboard"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <div className="dashboard-topline">
        <span>YOUR DATA / ANALYTICS STUDIO</span>
        <span className="dashboard-live"><i /> WORKBOOK PROCESSED</span>
      </div>

      <div className="dashboard-heading">
        <div>
          <span className="dashboard-kicker">THE YEAR, DECODED.</span>
          <h2>Your numbers.<br /><em>Your momentum.</em></h2>
          <p>Insights calculated from the LinkedIn data you uploaded.</p>
        </div>
        <div className="dashboard-stamp">
          <Sparkles size={24} />
          <span>YOUR</span>
          <strong>2025—26</strong>
          <span>IN REVIEW</span>
        </div>
      </div>

      <div className="metric-grid">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.article
              className="metric-card"
              key={card.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.09, duration: 0.45 }}
            >
              <div className="metric-card-top">
                <span>{card.label}</span>
                <Icon size={19} />
              </div>
              <strong>{card.value}</strong>
              <small>{card.note}</small>
              <span className="metric-card-index">0{index + 1}</span>
            </motion.article>
          );
        })}
      </div>

      <div className="dashboard-section-heading">
        <div>
          <span>01 / CONSISTENCY</span>
          <h3>The rhythm of your year.</h3>
        </div>
        <span className="dashboard-record-count">{chartData.length} RECORDS</span>
      </div>

      <div className="chart-panel">
        <div className="chart-panel-heading">
          <div>
            <strong>Daily performance</strong>
            <span>Impressions and engagements over time</span>
          </div>
          <TrendingUp size={22} />
        </div>

        {chartData.length > 0 ? (
          <div className="performance-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="impressionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d5ff55" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#d5ff55" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="engagementGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#68cfff" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#68cfff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#ffffff12" vertical={false} />
                <XAxis dataKey="label" stroke="#78847b" tickLine={false} axisLine={false} minTickGap={35} />
                <YAxis stroke="#78847b" tickLine={false} axisLine={false} width={48} tickFormatter={value => formatMetric(value)} />
                <Tooltip
                  contentStyle={{ background: "#101711", border: "1px solid #526047", borderRadius: 8, color: "#fff" }}
                  labelStyle={{ color: "#d5ff55" }}
                  formatter={value => formatMetric(value)}
                />
                <Area type="monotone" dataKey="impressions" name="Impressions" stroke="#d5ff55" strokeWidth={2} fill="url(#impressionGradient)" />
                <Area type="monotone" dataKey="engagements" name="Engagements" stroke="#68cfff" strokeWidth={2} fill="url(#engagementGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="chart-empty">No usable daily trend records were detected.</div>
        )}

        <div className="chart-legend">
          <span><i className="legend-lime" /> IMPRESSIONS</span>
          <span><i className="legend-blue" /> ENGAGEMENTS</span>
        </div>
      </div>

      <div className="dashboard-section-heading follower-section-heading">
        <div>
          <span>02 / AUDIENCE GROWTH</span>
          <h3>Your community, taking shape.</h3>
        </div>
        <span className="dashboard-record-count">{followerChartData.length} RECORDS</span>
      </div>

      <div className="follower-growth-panel">
        <div className="follower-growth-header">
          <div>
            <span className="follower-growth-kicker">FOLLOWER MOMENTUM</span>
            <h4>One connection at a time<span>.</span></h4>
            <p>Your cumulative follower count, reconstructed from daily new followers.</p>
          </div>
          <div className="follower-growth-total">
            <strong>{formatMetric(metrics.latestFollowers)}</strong>
            <span>TOTAL FOLLOWERS</span>
          </div>
        </div>

        <div className="follower-stats">
          <div>
            <span>STARTING FOLLOWERS</span>
            <strong>{formatMetric(startingFollowers)}</strong>
          </div>
          <div>
            <span>NEW FOLLOWERS</span>
            <strong>+{formatMetric(totalNewFollowers)}</strong>
          </div>
          <div>
            <span>DAILY RECORDS</span>
            <strong>{formatMetric(followerChartData.length)}</strong>
          </div>
        </div>

        {followerChartData.length ? (
          <div className="follower-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={followerChartData}>
                <defs>
                  <linearGradient id="followerGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#68cfff" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#68cfff" stopOpacity={0.015} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#ffffff12" vertical={false} />
                <XAxis
                  dataKey="label"
                  stroke="#78847b"
                  tickLine={false}
                  axisLine={false}
                  minTickGap={35}
                />
                <YAxis
                  stroke="#78847b"
                  tickLine={false}
                  axisLine={false}
                  width={48}
                  tickFormatter={value => formatMetric(value)}
                  domain={["dataMin", "dataMax"]}
                />
                <Tooltip
                  contentStyle={{
                    background: "#101711",
                    border: "1px solid #526047",
                    borderRadius: 8,
                    color: "#fff"
                  }}
                  labelStyle={{ color: "#68cfff" }}
                  formatter={(value, name) => [
                    formatMetric(value),
                    name === "cumulativeFollowers" ? "Total followers" : name
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="cumulativeFollowers"
                  name="Total followers"
                  stroke="#68cfff"
                  strokeWidth={2.5}
                  fill="url(#followerGradient)"
                  activeDot={{ r: 5, fill: "#68cfff", stroke: "#080b09", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="chart-empty">
            No daily follower-growth records were detected in this workbook.
          </div>
        )}

        <div className="follower-growth-footnote">
          <span><i /> CUMULATIVE FOLLOWER GROWTH</span>
          <span>Based on the workbook's daily new-follower records</span>
        </div>
      </div>
      <div className="dashboard-section-heading follower-section-heading">
        <div>
          <span>02 / AUDIENCE GROWTH</span>
          <h3>Your community, taking shape.</h3>
        </div>
        <span className="dashboard-record-count">{followerChartData.length} RECORDS</span>
      </div>

      <div className="follower-growth-panel">
        <div className="follower-growth-header">
          <div>
            <span className="follower-growth-kicker">FOLLOWER MOMENTUM</span>
            <h4>One connection at a time<span>.</span></h4>
            <p>Your cumulative follower count, reconstructed from daily new followers.</p>
          </div>
          <div className="follower-growth-total">
            <strong>{formatMetric(metrics.latestFollowers)}</strong>
            <span>TOTAL FOLLOWERS</span>
          </div>
        </div>

        <div className="follower-stats">
          <div>
            <span>STARTING FOLLOWERS</span>
            <strong>{formatMetric(startingFollowers)}</strong>
          </div>
          <div>
            <span>NEW FOLLOWERS</span>
            <strong>+{formatMetric(totalNewFollowers)}</strong>
          </div>
          <div>
            <span>DAILY RECORDS</span>
            <strong>{formatMetric(followerChartData.length)}</strong>
          </div>
        </div>

        {followerChartData.length ? (
          <div className="follower-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={followerChartData}>
                <defs>
                  <linearGradient id="followerGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#68cfff" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#68cfff" stopOpacity={0.015} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#ffffff12" vertical={false} />
                <XAxis
                  dataKey="label"
                  stroke="#78847b"
                  tickLine={false}
                  axisLine={false}
                  minTickGap={35}
                />
                <YAxis
                  stroke="#78847b"
                  tickLine={false}
                  axisLine={false}
                  width={48}
                  tickFormatter={value => formatMetric(value)}
                  domain={["dataMin", "dataMax"]}
                />
                <Tooltip
                  contentStyle={{
                    background: "#101711",
                    border: "1px solid #526047",
                    borderRadius: 8,
                    color: "#fff"
                  }}
                  labelStyle={{ color: "#68cfff" }}
                  formatter={(value, name) => [
                    formatMetric(value),
                    name === "cumulativeFollowers" ? "Total followers" : name
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="cumulativeFollowers"
                  name="Total followers"
                  stroke="#68cfff"
                  strokeWidth={2.5}
                  fill="url(#followerGradient)"
                  activeDot={{ r: 5, fill: "#68cfff", stroke: "#080b09", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="chart-empty">
            No daily follower-growth records were detected in this workbook.
          </div>
        )}

        <div className="follower-growth-footnote">
          <span><i /> CUMULATIVE FOLLOWER GROWTH</span>
          <span>Based on the workbook's daily new-follower records</span>
        </div>
      </div>
      <div className="insight-grid">
        <article className="insight-card peak-card">
          <div className="insight-icon"><Trophy size={21} /></div>
          <span>YOUR PEAK ENGAGEMENT DAY</span>
          <strong>{peak ? formatDate(peak.date) : "Not available"}</strong>
          <p>{peak ? `${peakValue} engagements recorded on this day.` : "No peak day could be identified."}</p>
        </article>
        <article className="insight-card">
          <div className="insight-icon"><CalendarDays size={21} /></div>
          <span>DATA COVERAGE</span>
          <strong>{formatMetric(metrics.dailyRecords)}</strong>
          <p>Daily records included in the engagement dataset.</p>
        </article>
      </div>

      <div className="dashboard-section-heading">
        <div>
          <span>03 / CONTENT INTELLIGENCE</span>
          <h3>Your work, ranked twice.</h3>
        </div>
        <span className="dashboard-record-count">TWO LEADERBOARDS</span>
      </div>

      <div className="leaderboard-grid">
        <motion.article
          className="leaderboard-panel leaderboard-engagement"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <div className="leaderboard-heading">
            <div>
              <span className="leaderboard-kicker">01 / COMMUNITY RESPONSE</span>
              <h4>Most engaging posts<span>.</span></h4>
              <p>The posts that sparked the strongest response.</p>
            </div>
            <div className="leaderboard-symbol">↗</div>
          </div>

          <div className="leaderboard-total">
            <strong>{engagementPosts.length}</strong>
            <span>RANKED POSTS</span>
          </div>

          {engagementPosts.length ? engagementPosts.map((post, index) => (
            <motion.article
              className="leaderboard-row"
              key={`engagement-${post.url}-${index}`}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.055, duration: 0.35 }}
            >
              <span className="leaderboard-rank">{String(index + 1).padStart(2, "0")}</span>
              <div className="leaderboard-info">
                <strong>{formatMetric(post.value)} engagements</strong>
                <span>{formatDate(post.publishedDate)}</span>
                <a href={post.url} target="_blank" rel="noreferrer">
                  VIEW POST <ArrowUpRight size={13} />
                </a>
              </div>
              <span className="leaderboard-value">{formatMetric(post.value)}</span>
            </motion.article>
          )) : (
            <div className="leaderboard-empty">No engagement-ranked posts were found.</div>
          )}
        </motion.article>

        <motion.article
          className="leaderboard-panel leaderboard-impressions"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.12 }}
        >
          <div className="leaderboard-heading">
            <div>
              <span className="leaderboard-kicker">02 / CONTENT REACH</span>
              <h4>Most viewed posts<span>.</span></h4>
              <p>The posts that travelled the furthest.</p>
            </div>
            <div className="leaderboard-symbol">◎</div>
          </div>

          <div className="leaderboard-total">
            <strong>{impressionPosts.length}</strong>
            <span>RANKED POSTS</span>
          </div>

          {impressionPosts.length ? impressionPosts.map((post, index) => (
            <motion.article
              className="leaderboard-row"
              key={`impressions-${post.url}-${index}`}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.055, duration: 0.35 }}
            >
              <span className="leaderboard-rank">{String(index + 1).padStart(2, "0")}</span>
              <div className="leaderboard-info">
                <strong>{formatMetric(post.value)} impressions</strong>
                <span>{formatDate(post.publishedDate)}</span>
                <a href={post.url} target="_blank" rel="noreferrer">
                  VIEW POST <ArrowUpRight size={13} />
                </a>
              </div>
              <span className="leaderboard-value">{formatMetric(post.value)}</span>
            </motion.article>
          )) : (
            <div className="leaderboard-empty">No impression-ranked posts were found.</div>
          )}
        </motion.article>
      </div>


      <div className="dashboard-section-heading">
        <div>
          <span>04 / COMMUNITY</span>
          <h3>The people behind the numbers.</h3>
        </div>
      </div>

      <div className="demographic-grid">
        <article className="demographic-panel">
          <Users size={21} />
          <h4>Audience demographics</h4>
          {audience.length ? audience.slice(0, 8).map((item, index) => (
            <div className="demographic-row" key={`audience-${index}`}>
              <span className="demographic-value">
                <small>{item.category || "Category"}</small>
                <strong>{item.value || "—"}</strong>
              </span>
              <strong>{item.percentage ?? "—"}</strong>
            </div>
          )) : <p>Audience breakdown unavailable.</p>}
        </article>
        <article className="demographic-panel">
          <Activity size={21} />
          <h4>Content demographics</h4>
          {content.length ? content.slice(0, 8).map((item, index) => (
            <div className="demographic-row" key={`content-${index}`}>
              <span className="demographic-value">
                <small>{item.category || "Category"}</small>
                <strong>{item.value || "—"}</strong>
              </span>
              <strong>{item.percentage ?? "—"}</strong>
            </div>
          )) : <p>Content breakdown unavailable.</p>}
        </article>
      </div>

      <div className="dashboard-footnote">
        <Sparkles size={15} />
        <span>Generated from your uploaded workbook. Figures depend on the available export fields and are not independently verified by LinkedIn.</span>
      </div>
    </motion.section>
  );
}

function LandingPage() {
  const navigate = useNavigate();
const sectionRef = useRef(null);
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);

  function selectFile(selected) {
    if (selected) {
      setFile(selected);
      setUploadMessage("");
    }
  }

  async function uploadFile() {
    if (!file || uploading) return;
    setUploading(true);
    setUploadMessage("Uploading and inspecting your file...");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/upload`, {
        method: "POST",
        body: formData
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Upload failed.");
      navigate("/studio", { state: { result } });
      setUploadMessage(result.message);
    } catch (error) {
      setUploadMessage(error.message || "Could not connect to the server.");
    } finally {
      setUploading(false);
    }
  }
  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    selectFile(event.dataTransfer.files?.[0]);
  }

  return (
    <main className="experience">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grain" />

      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-symbol">L<span>W</span></span>
          <span className="brand-wordmark"><span className="brand-wordmark-line"><LinkedInBrandMark />LINKEDIN</span><span className="brand-light">WRAPPED</span></span>
        </a>

        <div className="edition">THE 2026 EDITION <span>●</span></div>

        <a className="top-link" href="#about">THE CREATOR <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            YOUR YEAR, COMPILED.
          </div>

          <h1>
            Your year<br />
            <span className="outline-word">in</span><br />
            <span className="lime-word">code<span className="period">.</span></span>
          </h1>

          <p className="hero-description">
            Every post was a signal. Every connection, a new branch.
            Compile your LinkedIn activity into a visual story
            of the ideas, people and progress you created.
          </p>

          <div className="hero-actions">
            <button className="primary-button" onClick={() => sectionRef.current?.scrollIntoView({ behavior: "smooth" })}>
              <span>START MY YEAR</span>
              <span className="button-arrow">↗</span>
            </button>
            <a className="secondary-button" href="#experience">EXPLORE THE EXPERIENCE <span>↓</span></a>
          </div>

          <div className="hero-proof">
            <div className="proof-dot" />
            <span>NO ACCOUNT REQUIRED</span>
            <i />
            <span>YOUR DATA. YOUR STORY.</span>
          </div>
        </div>

        <div className="hero-art dev-hero-art" aria-label="Animated developer terminal illustration">
  <div className="dev-art-topline">
    <span><i></i> SYSTEM ONLINE</span>
    <span>SESSION_2026.LOG</span>
  </div>

  <div className="dev-year-mark" aria-hidden="true">
    <span>20</span><em>26</em>
  </div>

  <div className="dev-terminal">
    <div className="dev-terminal-bar">
      <div className="dev-window-dots"><i></i><i></i><i></i></div>
      <span>amit@linkedin-wrapped <b>~/year-in-review</b></span>
      <span className="dev-terminal-lock">● LOCAL</span>
    </div>

    <div className="dev-terminal-body">
      <div className="dev-code-line"><span className="dev-ln">01</span><span className="dev-purple">const</span> <span className="dev-blue">year</span> <span className="dev-muted">=</span> <span className="dev-green">2026</span><span className="dev-muted">;</span></div>
      <div className="dev-code-line"><span className="dev-ln">02</span><span className="dev-purple">const</span> <span className="dev-blue">creator</span> <span className="dev-muted">=</span> <span className="dev-yellow">"you"</span><span className="dev-muted">;</span></div>
      <div className="dev-code-line dev-code-gap"><span className="dev-ln">03</span><span className="dev-muted">// a year worth remembering</span></div>
      <div className="dev-code-line"><span className="dev-ln">04</span><span className="dev-purple">await</span> <span className="dev-blue">compileStory</span><span className="dev-muted">({`{`}</span></div>
      <div className="dev-code-line dev-code-indent"><span className="dev-blue">reach</span><span className="dev-muted">:</span> <span className="dev-green">∞</span><span className="dev-muted">,</span></div>
      <div className="dev-code-line dev-code-indent"><span className="dev-blue">ideas</span><span className="dev-muted">:</span> <span className="dev-yellow">"shared"</span><span className="dev-muted">,</span></div>
      <div className="dev-code-line dev-code-indent"><span className="dev-blue">growth</span><span className="dev-muted">:</span> <span className="dev-green">true</span></div>
      <div className="dev-code-line"><span className="dev-ln">08</span><span className="dev-muted">{`});`}</span></div>
      <div className="dev-code-line dev-code-gap"><span className="dev-ln">09</span><span className="dev-green">// compilation complete</span></div>
      <div className="dev-code-line dev-command"><span className="dev-ln">10</span><span className="dev-prompt">➜</span> npm run <span className="dev-yellow">your-story</span><span className="dev-cursor"></span></div>
    </div>

    <div className="dev-terminal-output">
      <span className="dev-output-check">✓</span>
      <span>7 chapters discovered</span>
      <span className="dev-output-time">READY</span>
    </div>
  </div>

  <div className="dev-float-tag dev-tag-top">
    <span>01 / REACH</span>
    <strong>∞</strong>
    <small>NO LIMITS</small>
  </div>

  <div className="dev-float-tag dev-tag-bottom">
    <span>BUILD STATUS</span>
    <strong><i></i> GROWING</strong>
    <small>COMMIT AFTER COMMIT.</small>
  </div>

  <div className="dev-graph-card">
    <div className="dev-graph-heading"><span>YOUR MOMENTUM</span><b>2026</b></div>
    <div className="dev-graph-bars">
      <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
    </div>
    <div className="dev-graph-foot"><span>JAN</span><span>DEC</span></div>
  </div>

  <div className="dev-art-footer">
    <span>MADE OF IDEAS, NOT JUST NUMBERS.</span>
    <span>010101 / 2026</span>
  </div>
</div>
<div className="hero-index"><span>01</span> / THE BEGINNING</div>
        <div className="hero-side-note">SCROLL TO DISCOVER <span>↓</span></div>
      </section>

      <section className="marquee" aria-label="Your year in review">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, index) => (
            <div className="marquee-content" key={index}>
              <span>THE POSTS</span><i>✳</i><span>THE PEOPLE</span><i>✳</i><span>THE PROGRESS</span><i>✳</i><span>THE MOMENTS</span><i>✳</i>
            </div>
          ))}
        </div>
      </section>

      <section className="manifesto" id="experience">
        <div className="section-kicker"><span>02 / THE BIGGER PICTURE</span><span>NOT JUST ANOTHER ANALYTICS DASHBOARD</span></div>

        <div className="manifesto-heading">
          <h2>Numbers tell you<br />what happened.</h2>
          <div className="manifesto-right">
            <span className="asterisk">✳</span>
            <h2 className="lime-word">Stories tell you<br />why it mattered.</h2>
          </div>
        </div>

        <div className="story-grid">
          {stories.map((story, index) => (
            <article className="story-card" key={story.number}>
              <div className="story-top"><span>{story.number} / 04</span><span>{story.symbol}</span></div>
              <div className="story-art">
                <div className={`story-shape shape-${index + 1}`} />
                <span className="story-art-number">{story.number}</span>
              </div>
              <h3>{story.title}</h3>
              <p>{story.subtitle}</p>
              <div className="story-bottom"><span>YOUR YEARBOOK</span><span>↗</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="upload-section" ref={sectionRef} id="start">
        <div className="upload-heading">
          <span className="section-label">03 / MAKE IT YOURS</span>
          <h2>Let's make<br /><em>your year.</em></h2>
          <p>Start with your LinkedIn data export.<br />We'll take it from there.</p>
        </div>

        <div
          className={`upload-panel ${dragging ? "is-dragging" : ""} ${file ? "file-selected" : ""}`}
          onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <div className="upload-panel-top"><span>YOUR DATA STARTS HERE</span><span>STEP 01 — 03</span></div>

          <div className="upload-target">
            <div className="upload-icon">{file ? "✓" : "↥"}</div>
            <h3>{file ? "File selected." : "Bring your LinkedIn export."}</h3>
            <p>{file ? file.name : "Drop your export here or choose it from your device."}</p>
            <input
              ref={fileInputRef}
              className="hidden-input"
              type="file"
              accept=".xlsx"
              onChange={(event) => selectFile(event.target.files?.[0])}
            />
            <button className="choose-button" onClick={() => fileInputRef.current?.click()}>
              {file ? "CHANGE FILE" : "CHOOSE YOUR FILE"} <span>↗</span>
            </button>
            <button
              className="choose-button"
              onClick={uploadFile}
              disabled={!file || uploading}
            >
              {uploading ? "INSPECTING..." : "UPLOAD & INSPECT"} <span>↗</span>
            </button>
            {uploadMessage && <p className="upload-feedback">{uploadMessage}</p>}
          </div>
          <div className="upload-help">
            <p className="upload-help-kicker">DON'T HAVE YOUR ANALYTICS FILE?</p>
            <a
              className="upload-help-button"
              href="https://www.linkedin.com/analytics/creator/content/"
              target="_blank"
              rel="noreferrer"
            >
              GET YOUR DATA FROM LINKEDIN <span>↗</span>
            </a>
            <details className="upload-help-details">
              <summary>How to export your LinkedIn analytics</summary>
              <ol>
                <li>Open LinkedIn on a desktop and go to your profile.</li>
                <li>In the Analytics section, select <strong>Show all analytics</strong>.</li>
                <li>Open <strong>Post impressions</strong>, choose a date range covering 2026, then select <strong>Export</strong> in the upper-right corner.</li>
                <li>Download the analytics as an <strong>.xlsx</strong> workbook.</li>
                <li>Return here and upload that workbook. This uploader accepts one workbook per upload; it does not merge separate exports.</li>
              </ol>
              <a href="https://www.linkedin.com/help/linkedin/answer/a703268" target="_blank" rel="noreferrer">
                View LinkedIn's official export instructions ↗
              </a>
            </details>
            <p className="upload-help-note">Your recap includes only the metrics and worksheets present in the workbook you upload. If LinkedIn provides separate Posts and Audience exports, this upload flow does not combine them.</p>
          </div>
          <div className="upload-panel-bottom">
            <span>XLSX EXCEL WORKBOOK</span>
            <span>MAXIMUM 25 MB</span>
            <span>SECURE SERVER-SIDE INSPECTION</span>
          </div>
        </div>
      </section>

      <section className="creator" id="about">
        <div className="creator-top"><span>04 / THE PERSON BEHIND THE PROJECT</span><span>INDEPENDENTLY BUILT</span></div>
        <div className="creator-layout">
          <div className="creator-monogram">AM<span>.</span></div>
          <div className="creator-content">
            <span className="creator-label">DESIGNED & DEVELOPED BY</span>
            <h2>Amit<br /><em>Mavinakatti.</em></h2>
            <p>
              A computer science student, technology enthusiast and
              content creator building experiences at the intersection
              of creativity, engineering and community.
            </p>
            <div className="creator-links">
              <a href={links.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LINKEDIN <span>↗</span></a>
              <a href={links.github} target="_blank" rel="noreferrer"><GithubIcon /> GITHUB <span>↗</span></a>
              <a href={links.portfolio} target="_blank" rel="noreferrer">PORTFOLIO <span>↗</span></a>
            </div>
          </div>
          <div className="creator-side">
            <span>BUILT WITH CURIOSITY.</span>
            <strong>001</strong>
            <span>AN IDEA BY AMIT MAVINAKATTI</span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a className="footer-brand" href="#"><LinkedInBrandMark /><span className="footer-wordmark">LINKEDIN<span>WRAPPED.</span></span></a>
        <span>YOUR YEAR. YOUR GROWTH. YOUR STORY.</span>
        <span>© 2026–2027 Amit Mavinakatti. All rights reserved.</span>
      </footer>
    </main>
  );
}







function DashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const result = location.state?.result;
  const analytics = result?.analytics ?? location.state?.analytics;

  return (
    <main className="dashboard-page">
      <header className="dashboard-topbar">
        <a className="dashboard-brand" href="/"><LinkedInBrandMark />LINKEDIN<span>WRAPPED.</span></a>
        <button
          className="dashboard-back"
          onClick={() => navigate("/")}
        >
          ← BACK TO HOME
        </button>
      </header>

      {result && (
        <div className="dashboard-workbook-meta">
          <span>WORKBOOK PROCESSED</span>
          <strong>{result.filename}</strong>
          <span>{result.worksheetCount} WORKSHEETS · {result.totalRows} ROWS</span>
        </div>
      )}

      <AnalyticsDashboard analytics={analytics} />

      {result?.sheets?.length > 0 && (
        <details className="raw-workbook-details dashboard-raw-data">
          <summary>EXPLORE RAW WORKBOOK DATA</summary>
          {result.sheets.map((sheet, index) => (
            <div className="sheet-card" key={`${sheet.name}-${index}`}>
              <div className="sheet-card-heading">
                <span className="sheet-index">{String(index + 1).padStart(2, "0")}</span>
                <strong>{sheet.name}</strong>
                <span className="sheet-count">{sheet.rowCount} ROWS</span>
              </div>
              <div className="sheet-headers">
                {sheet.headers?.map((header, headerIndex) => (
                  <span key={`${header}-${headerIndex}`}>{header}</span>
                ))}
              </div>
            </div>
          ))}
        </details>
      )}
      <footer className="footer dashboard-footer">
        <a className="footer-brand" href="/"><LinkedInBrandMark /><span className="footer-wordmark">LINKEDIN<span>WRAPPED.</span></span></a>
        <span>YOUR YEAR. YOUR GROWTH. YOUR STORY.</span>
        <span>© 2026–2027 Amit Mavinakatti. All rights reserved.</span>
      </footer>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/studio" element={<WrappedStudioPage />} />
          <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}
