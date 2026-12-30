
<div align="center">

# LINKEDIN WRAPPED

### Your year. Your growth. Your story.

**Turn your LinkedIn journey into a story worth sharing.**

A personalised LinkedIn analytics and storytelling experience that transforms your annual performance data into beautifully designed, interactive and downloadable Wrapped stories.

<br />

[**🚀 Open Live App**](https://linkedin-wrapped-self.vercel.app) · [**GitHub Repository**](https://github.com/Amit-Mavinakatti/linkedin-wrapped)

<br />

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Live-success?style=flat-square)

</div>

---

## ✨ Overview

Your LinkedIn journey is more than a collection of numbers.

Every post, impression, engagement, new connection and milestone contributes to a story worth remembering.

**LinkedIn Wrapped** turns your LinkedIn analytics export into a personalised year-in-review experience.

Upload your LinkedIn analytics workbook, explore your performance, customise your story and export it in formats designed for sharing.

Whether you're a student, content creator, professional or an active member of the LinkedIn community, LinkedIn Wrapped gives you a creative way to look back at your year.

> Not another analytics dashboard. A story about your year.

## 🚀 Live Experience

<div align="center">

### Create your own LinkedIn Wrapped

[![Open LinkedIn Wrapped](https://img.shields.io/badge/CREATE_YOUR_WRAPPED-Visit_Live_App-9B7CFF?style=for-the-badge)](https://linkedin-wrapped-self.vercel.app)

</div>

**Experience the complete workflow:**

1. Upload your LinkedIn analytics `.xlsx` workbook.
2. Let the analytics engine process your data.
3. Explore your performance insights.
4. Personalise your Wrapped story.
5. Preview and customise the story scenes.
6. Export your creation and share it with your network.

## 🎨 Features

### 📊 LinkedIn Analytics Processing

Transform exported LinkedIn data into meaningful performance insights.

- Total impressions and engagements.
- Engagement rate calculation.
- Follower and new-follower metrics.
- Daily performance trends.
- Peak engagement day.
- Top-performing posts by engagements.
- Top-performing posts by impressions.
- Audience and content demographics when available.
- Workbook worksheet and data inspection.

### 🎬 Personalised Story Studio

A dedicated creative workspace to turn analytics into a visual story.

- Personalise your name and headline.
- Select which metrics appear in your story.
- Customise the story structure.
- Preview individual story scenes.
- Switch between multiple visual themes.
- Review the final composition before exporting.

### 🎨 Four Visual Themes

Choose an art direction that matches your personality.

| Theme | Visual direction |
|---|---|
| Editorial | Layered art direction |
| Midnight | Cinematic atmosphere |
| Minimal | Quiet sophistication |
| Electric | Expressive energy |

### 📦 Multiple Export Formats

Your story should be easy to share.

| Format | Output |
|---|---|
| PNG Carousel | Six-slide high-resolution image package |
| Cover PNG | Individual high-resolution cover |
| Animated GIF | Looping animated story |
| Video | MP4 / WebM, depending on browser support |

Exports are generated from the selected story configuration.

### 🔗 Built for Sharing

- Generate a LinkedIn-ready caption.
- Copy your caption directly from the studio.
- Open the LinkedIn post composer.
- Download your story and share it with your network.
- Website branding is included on the cover of generated stories.

---

## 🖥️ Product Architecture

LinkedIn Wrapped uses a separate frontend and backend architecture.

```mermaid
flowchart TD
    A["User"] --> B["React + Vite Frontend"]
    B --> C["Upload LinkedIn XLSX"]
    C --> D["Express API"]
    D --> E["ExcelJS Workbook Processing"]
    E --> F["Analytics Engine"]
    F --> G["Structured Analytics Data"]
    G --> B
    B --> H["Personalised Story Studio"]
    H --> I["Story Renderer"]
    I --> J["PNG Carousel"]
    I --> K["Animated GIF"]
    I --> L["MP4 / WebM Video"]
    J --> M["Download & Share"]
    K --> M
    L --> M
```

### Frontend

The React application handles:

- User interface and navigation.
- Workbook upload workflow.
- Analytics presentation.
- Story customisation.
- Scene previews.
- Client-side rendering and exports.

### Backend

The Express API handles:

- Excel workbook upload.
- Workbook parsing and normalisation.
- Worksheet processing.
- Analytics calculations.
- Structured JSON responses.

### Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend API | Render |
| Source code | GitHub |

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| Vite 8 | Development server and build tooling |
| React Router | Client-side navigation |
| Framer Motion | UI animations and transitions |
| Recharts | Data visualisation |
| Lucide React | Interface icons |
| gifenc | Animated GIF generation |
| fflate | ZIP generation and compression |
| JavaScript | Application logic |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | REST API |
| ExcelJS | Excel workbook processing |
| Multer | File upload handling |
| Helmet | HTTP security headers |
| CORS | Cross-origin request configuration |
| Zod | Schema validation dependency |
| PapaParse | CSV parsing dependency |
| JSZip | ZIP processing dependency |

---

## 📁 Project Structure

```text
linkedin-wrapped/
│
├── client/
│   ├── public/
│   │
│   ├── src/
│   │   ├── WrappedStudio.jsx
│   │   ├── StoryScenes.jsx
│   │   ├── storyRenderer.js
│   │   ├── story-scenes.css
│   │   └── ...
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── server.js
│   │   ├── app.js
│   │   └── analytics.js
│   │
│   └── package.json
│
├── package.json
├── package-lock.json
└── .gitignore
```

---

## ⚙️ Getting Started

Want to explore or run LinkedIn Wrapped locally?

Follow these steps.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (Node.js 22 LTS recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Amit-Mavinakatti/linkedin-wrapped.git

cd linkedin-wrapped
```

### 2. Install dependencies

Install the root, frontend and backend dependencies.

```bash
npm install

npm install --prefix client

npm install --prefix server
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
CLIENT_URL=http://localhost:5173
```

Create a `.env` file inside the `client` directory.

```env
VITE_API_URL=http://localhost:5000
```

For production, configure the corresponding environment variables in your hosting platforms.

### 4. Start the application

**Option A — Run frontend and backend together**

From the root directory:

```bash
npm run dev
```

**Option B — Run services separately**

Terminal 1 — Backend:

```bash
npm run dev:server
```

Terminal 2 — Frontend:

```bash
npm run dev:client
```

The frontend will be available at:

```text
http://localhost:5173
```

The backend runs at:

```text
http://localhost:5000
```

### 5. Build the frontend

```bash
npm run build --prefix client
```

### 6. Run lint checks

```bash
npm run lint --prefix client
```

---

## 🔌 API Reference

The backend exposes the following endpoints.

### Health Check

```http
GET /api/health
```

Checks whether the API is running.

Example response:

```json
{
  "success": true,
  "message": "LinkedIn Wrapped API is running!"
}
```

### Upload Analytics Workbook

```http
POST /api/upload
```

Uploads and processes a LinkedIn analytics Excel workbook.

**Request format:** `multipart/form-data`

| Field | Type | Description |
|---|---|---|
| `file` | `.xlsx` | LinkedIn analytics workbook |

Successful requests return structured analytics, workbook information and worksheet previews.

**Upload constraints:**

- Excel `.xlsx` format only.
- Maximum upload size: 25 MB.
- Workbook worksheet limit: 100.

---

## 🔐 Data Handling & Privacy

Your LinkedIn analytics can contain personal and professional information. Data handling matters.

- Workbook uploads are processed by the backend in memory.
- The upload implementation uses memory-based file storage.
- The application does not currently configure a persistent database for uploaded workbooks.
- Uploads are restricted by file type and size.
- The API uses Helmet security headers and configured CORS origins.

**Important:** Your workbook is sent to the deployed backend for processing. Do not upload information you are not comfortable submitting to the service. Review the current deployment and data-handling implementation before using sensitive exports.

---

## ☁️ Deployment

LinkedIn Wrapped uses two separate deployment services.

### Frontend — Vercel

Production URL:

https://linkedin-wrapped-self.vercel.app

Configuration:

| Setting | Value |
|---|---|
| Root directory | `client` |
| Framework | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variable | `VITE_API_URL` |

### Backend — Render

Production API:

https://linkedin-wrapped-api.onrender.com

Configuration:

| Setting | Value |
|---|---|
| Root directory | `server` |
| Build command | `npm install` |
| Start command | `npm start` |
| Environment variable | `CLIENT_URL` |

The `CLIENT_URL` environment variable should contain the production frontend origin.

---

## 🗺️ Development Roadmap

LinkedIn Wrapped is an evolving project.

The following are potential areas for continued development, not claims of existing functionality.

- [ ] Expand analytics insights and storytelling.
- [ ] Improve the mobile creation experience.
- [ ] Add more visual themes and creative layouts.
- [ ] Further optimise export performance and file sizes.
- [ ] Expand accessibility and usability.
- [ ] Add automated tests for analytics and export workflows.
- [ ] Improve documentation and developer onboarding.

---

## 👨‍💻 Creator

<div align="center">

### Amit Mavinakatti

Computer Science Student · Developer · Creator

Building products that combine technology, creativity and meaningful user experiences.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/amitmd8/)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github)](https://github.com/Amit-Mavinakatti)

</div>

---

<div align="center">

**Made to celebrate the stories behind the statistics.**

If you create your Wrapped, share it with your network and tag the project.

[**Create Your LinkedIn Wrapped →**](https://linkedin-wrapped-self.vercel.app)

</div>
