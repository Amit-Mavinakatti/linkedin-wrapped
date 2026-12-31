import { useMemo, useRef, useState } from "react";
import StoryScene from "./StoryScenes.jsx";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft, Download, Image as ImageIcon, Film, Repeat2,
  Share2, Sparkles, Copy, Check, Palette, Eye, Type,
  BarChart3, LayoutTemplate, ChevronLeft, ChevronRight
} from "lucide-react";

import {
  STORY_SCENES,
  getStoryScenes,
  exportImageCarousel,
  exportCoverPng,
  exportAnimatedGif,
  exportStoryVideo
} from "./storyRenderer.js";

const templates = [
  { id: "editorial", name: "Editorial", desc: "Layered art direction", bg: "#101815", accent: "#d8ff70" },
  { id: "midnight", name: "Midnight", desc: "Cinematic atmosphere", bg: "#101025", accent: "#b4a5ff" },
  { id: "minimal", name: "Minimal", desc: "Quiet sophistication", bg: "#f0eee5", accent: "#244b3b" },
  { id: "electric", name: "Electric", desc: "Expressive energy", bg: "#190f1d", accent: "#ff9ccf" }
];

const metricOptions = [
  { id: "impressions", label: "Total impressions" },
  { id: "engagements", label: "Total engagements" },
  { id: "followers", label: "Total followers" },
  { id: "newFollowers", label: "New followers" },
  { id: "rate", label: "Engagement rate" }
];

const defaultSections = [
  { id: "intro", label: "Opening scene", description: "Your name and introduction" },
  { id: "metrics", label: "Data story", description: "Your selected metrics" },
  { id: "highlight", label: "Best work", description: "Your top-performing post" },
  { id: "closing", label: "Closing scene", description: "Your next chapter" }
];

function downloadBlob(blob, filename) {
  if (!blob) throw new Error("The export file could not be created.");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString("en-IN");
}

export default function WrappedStudioPage() {
  const location = useLocation();
  const navigate = useNavigate();


  const result = location.state?.result;
  const analytics = result?.analytics;
  const raw = analytics?.metrics || {};

  const [name, setName] = useState("");
  const [headline, setHeadline] = useState("A year of creating, connecting and growing.");

  const [template, setTemplate] = useState("editorial");
  const [metrics, setMetrics] = useState(["impressions", "engagements", "followers", "newFollowers", "rate"]);
  const [sections, setSections] = useState(["intro", "metrics", "highlight", "closing"]);
  const [format, setFormat] = useState("image");
  const [previewScene, setPreviewScene] = useState("cover");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const exportSceneRefs = useRef({});

  const data = useMemo(() => ({
    impressions: Number(raw.totalImpressions || 0),
    engagements: Number(raw.totalEngagements || 0),
    followers: Number(raw.latestFollowers || 0),
    newFollowers: Number(raw.newFollowers || 0),
    rate: raw.engagementRate == null ? null : Number(raw.engagementRate),
    peak: raw.peakEngagementDay?.date || raw.peakEngagementDay || "A year of progress",
    trends: analytics?.trends || [],
    followerTrends: analytics?.followerTrends || [],
    topPosts: analytics?.topPostsByEngagements || analytics?.topPosts || [],
    topPostsByImpressions: analytics?.topPostsByImpressions || [],
    demographics: analytics?.demographics || {}
  }), [
    analytics,
    raw.totalImpressions,
    raw.totalEngagements,
    raw.latestFollowers,
    raw.newFollowers,
    raw.engagementRate,
    raw.peakEngagementDay
  ]);

  const settings = useMemo(() => ({
    name: name.trim() || "Your name",
    headline,
    template,
    metrics,
    sections,
    showWebsiteCta: true,
    websiteUrl: "https://linkedin-wrapped-self.vercel.app"
  }), [name, headline, template, metrics, sections]);

  const scenes = useMemo(
    () => getStoryScenes(data, settings),
    [data, settings]
  );

function toggleMetric(id) {
    setMetrics(current => current.includes(id)
      ? current.filter(item => item !== id)
      : [...current, id]);
  }

  function toggleSection(id) {
    setSections(current => current.includes(id)
      ? current.filter(item => item !== id)
      : [...current, id]);
  }

  async function runExport(action, successMessage) {
    setBusy(true);
    setProgress(0);
    setStatus("Preparing your creation...");

    try {
      const result = await action();
      if (result?.blob) {
        downloadBlob(result.blob, result.filename);
      } else {
        downloadBlob(result.blob || result, result.filename || "linkedin-wrapped.zip");
      }
      setProgress(100);
      setStatus(successMessage);
    } catch (error) {
      console.error(error);
      setStatus(error.message || "Export failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function exportImages() {
    return runExport(
      async () => ({
        blob: await exportImageCarousel(data, settings, scenes.map(scene => exportSceneRefs.current[scene])),
        filename: "linkedin-wrapped-carousel.zip"
      }),
      "Your six-slide high-resolution carousel is ready."
    );
  }

  function exportCover() {
    return runExport(
      async () => ({
        blob: await exportCoverPng(data, settings, exportSceneRefs.current.cover),
        filename: "linkedin-wrapped-cover.png"
      }),
      "Your high-resolution cover image is ready."
    );
  }

  function exportGif() {
    return runExport(
      async () => ({
        blob: await exportAnimatedGif(data, settings, scenes.map(scene => exportSceneRefs.current[scene])),
        filename: "linkedin-wrapped-story.gif"
      }),
      "Your animated story GIF is ready."
    );
  }

  function exportVideo() {
    return runExport(
      async () => {
        const result = await exportStoryVideo(data, settings, setProgress, scenes.map(scene => exportSceneRefs.current[scene]));
        return {
          blob: result.blob,
          filename: `linkedin-wrapped-story.${result.extension}`
        };
      },
      "Your cinematic story video is ready."
    );
  }

  const caption = [
    "My LinkedIn year, wrapped.",
    "",
    `${name.trim() || "My year"} — a year of creating, connecting and growing.`,
    "",
    `${formatNumber(data.impressions)} impressions. ${formatNumber(data.engagements)} engagements.`,
    "",
    "Every post and conversation became part of the journey. Here's to the next chapter.",
    "",
    "#LinkedInWrapped #YearInReview #BuildInPublic"
  ].join("\n");

  async function copyCaption() {
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatus("Clipboard access was blocked by your browser.");
    }
  }

  if (!analytics) {
    return (
      <main className="wrapped-studio studio-empty">
        <Sparkles size={36} />
        <h1>Your story is waiting.</h1>
        <p>Upload your LinkedIn Excel export to create your Wrapped.</p>
        <button className="studio-primary" onClick={() => navigate("/")}>Back to upload</button>
      </main>
    );
  }

  const currentIndex = Math.max(0, scenes.indexOf(previewScene));

  return (
    <main className="wrapped-studio editor-page">
      <header className="studio-header">
        <button className="studio-back" onClick={() => navigate("/")}>
          <ArrowLeft size={18} /> Back
        </button>
        <div className="studio-brand"><svg className="studio-linkedin-mark" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="4" fill="#0A66C2" /><path fill="#fff" d="M7.1 9.2H4.5v8.3h2.6V9.2ZM5.8 8.1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM19.5 12.8c0-2.5-1.3-3.8-3.2-3.8-1.5 0-2.1.8-2.5 1.3V9.2h-2.6v8.3h2.6v-4.1c0-1.1.2-2.2 1.6-2.2s1.5 1.3 1.5 2.3v4h2.6v-4.7Z" /></svg> LINKEDIN WRAPPED</div>
        <span className="studio-year">STORY PRODUCTION STUDIO</span>
      </header>

      <section className="editor-heading">
        <div>
          <span className="studio-eyebrow">YOUR YEAR. YOUR CREATIVE STORY.</span>
          <h1>Make it <span>unforgettable.</span></h1>
          <p>Design the story. Preview every scene. Export the experience.</p>
        </div>
        <span className="editor-step">01 — ART DIRECTION</span>
      </section>

      <section className="editor-layout">
        <div className="editor-sidebar">
          <section className="editor-panel">
            <div className="editor-panel-title"><Type size={18} /><h2>Personal identity</h2></div>
            <label className="editor-label">YOUR NAME</label>
            <input className="editor-input" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" maxLength={45} />
            <label className="editor-label">YOUR HEADLINE</label>
            <textarea className="editor-input editor-textarea" value={headline} onChange={e => setHeadline(e.target.value)} maxLength={100} />


          </section>

          <section className="editor-panel">
            <div className="editor-panel-title"><BarChart3 size={18} /><h2>Choose your data</h2></div>
            <p className="editor-help">Only selected metrics will be included in your story.</p>
            {metricOptions.map(item => (
              <label className="editor-check" key={item.id}>
                <input type="checkbox" checked={metrics.includes(item.id)} onChange={() => toggleMetric(item.id)} />
                <span>{item.label}</span>
              </label>
            ))}
          </section>

          <section className="editor-panel">
            <div className="editor-panel-title"><LayoutTemplate size={18} /><h2>Story structure</h2></div>
            {defaultSections.map(item => (
              <label className="editor-check editor-section-check" key={item.id}>
                <input type="checkbox" checked={sections.includes(item.id)} onChange={() => toggleSection(item.id)} />
                <span><strong>{item.label}</strong><small>{item.description}</small></span>
              </label>
            ))}
          </section>

          <section className="editor-panel">
            <div className="editor-panel-title"><Palette size={18} /><h2>Art direction</h2></div>
            <div className="template-grid">
              {templates.map(item => (
                <button
                  key={item.id}
                  className={`template-option ${template === item.id ? "selected" : ""}`}
                  onClick={() => setTemplate(item.id)}
                >
                  <span className="template-swatch" style={{ background: item.bg, borderColor: item.accent }}>
                    <i style={{ background: item.accent }} />
                    <i style={{ background: "#ffffff" }} />
                    <i style={{ background: item.bg }} />
                  </span>
                  <strong>{item.name}</strong>
                  <small>{item.desc}</small>
                  {template === item.id && <Check size={16} />}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="editor-main">
          <div className="editor-preview-heading">
            <div><Eye size={17} /><strong>SCENE PREVIEW</strong></div>
            <span>{String(currentIndex + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}</span>
          </div>

          <div className="story-scene-picker">
            <button
              className="scene-arrow"
              onClick={() => setPreviewScene(scenes[(currentIndex - 1 + scenes.length) % scenes.length])}
              aria-label="Previous scene"
            ><ChevronLeft size={17} /></button>

            <div className="scene-tabs">
              {scenes.map((scene, index) => (
                <button
                  key={scene}
                  className={previewScene === scene ? "active" : ""}
                  onClick={() => setPreviewScene(scene)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {STORY_SCENES.find(item => item.id === scene)?.label || scene}
                </button>
              ))}
            </div>

            <button
              className="scene-arrow"
              onClick={() => setPreviewScene(scenes[(currentIndex + 1) % scenes.length])}
              aria-label="Next scene"
            ><ChevronRight size={17} /></button>
          </div>

          <motion.div className="editor-canvas-wrap" layout>
            <StoryScene scene={scenes.includes(previewScene) ? previewScene : scenes[0]} data={data} settings={settings} index={Math.max(0, scenes.indexOf(previewScene))} total={scenes.length} />
          </motion.div>

          <div className="story-export-stage" aria-hidden="true" style={{ position: "fixed", left: "-20000px", top: 0, width: 1200, pointerEvents: "none", zIndex: -1 }}>
            {scenes.map((scene, index) => (
              <div key={scene} style={{ width: 1200, height: 1500 }}>
                <div ref={node => { exportSceneRefs.current[scene] = node; }}>
                  <StoryScene scene={scene} data={data} settings={settings} index={index} total={scenes.length} />
                </div>
              </div>
            ))}
          </div>

          <div className="editor-export-panel">
            <span className="studio-eyebrow">CHOOSE YOUR FINAL FORMAT</span>

            <div className="editor-format-options">
              <button className={`editor-format ${format === "image" ? "active" : ""}`} onClick={() => setFormat("image")}>
                <ImageIcon size={21} /><strong>Image story</strong><small>6-slide PNG carousel</small>
              </button>
              <button className={`editor-format ${format === "gif" ? "active" : ""}`} onClick={() => setFormat("gif")}>
                <Repeat2 size={21} /><strong>Animated GIF</strong><small>Looping story</small>
              </button>
              <button className={`editor-format ${format === "video" ? "active" : ""}`} onClick={() => setFormat("video")}>
                <Film size={21} /><strong>Cinematic video</strong><small>MP4 / WebM</small>
              </button>
            </div>

            <button
              className="studio-primary studio-export"
              disabled={busy}
              onClick={format === "image" ? exportImages : format === "gif" ? exportGif : exportVideo}
            >
              <Download size={18} />
              {busy ? `RENDERING ${progress}%...` : `CREATE ${format.toUpperCase()}`}
            </button>

            {format === "image" && (
              <button className="studio-secondary editor-cover-download" disabled={busy} onClick={exportCover}>
                <ImageIcon size={17} /> DOWNLOAD COVER PNG SEPARATELY
              </button>
            )}

            {busy && <div className="render-progress"><span style={{ width: `${progress}%` }} /></div>}
            {status && <p className="studio-status" role="status">{status}</p>}
          </div>

          <div className="studio-share">
            <div className="studio-share-heading"><Share2 size={19} /><strong>Take your story to LinkedIn</strong></div>
            <p>Download your creation, copy your caption and attach the exported images, GIF or video to your LinkedIn post.</p>
            <button className="studio-secondary" onClick={copyCaption}>
              {copied ? <Check size={17} /> : <Copy size={17} />}
              {copied ? "CAPTION COPIED" : "COPY LINKEDIN CAPTION"}
            </button>
            <a className="studio-linkedin-link" href="https://www.linkedin.com/feed/?shareActive=true" target="_blank" rel="noreferrer">
              OPEN LINKEDIN POST COMPOSER <Share2 size={15} />
            </a>
          </div>
        </div>
      </section>

      <footer className="studio-footer">
        <span>YOUR YEAR. YOUR GROWTH. YOUR STORY.</span>
        <span>Created by <a href="https://www.linkedin.com/in/amitmd8/" target="_blank" rel="noreferrer">Amit Mavinakatti</a></span>
        <span>© 2026–2027 Amit Mavinakatti. All rights reserved.</span>
      </footer>
    </main>
  );
}
