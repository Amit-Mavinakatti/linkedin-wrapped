
<div align="center">


# LINKEDIN WRAPPED

### Your year. Your growth. Your story.

**Transform your LinkedIn journey into a story worth sharing.**

A personalised LinkedIn analytics and storytelling experience that transforms your LinkedIn performance data into beautifully designed, interactive and downloadable year-in-review stories.

<sub>Copyright © 2026 Amit Mavinakatti. All Rights Reserved.</sub>

<sub>Created, owned and maintained by <strong>Amit Mavinakatti</strong>.</sub>




<br/>

[**Live Application**](https://linkedin-wrapped-self.vercel.app) · [**GitHub Repository**](https://github.com/Amit-Mavinakatti/linkedin-wrapped)

[Email](mailto:amitmavinakatti1@gmail.com) · [LinkedIn](https://www.linkedin.com/in/amitmd8/) · [GitHub](https://github.com/Amit-Mavinakatti)

<br/>

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Deployment](https://img.shields.io/badge/Deployment-Live-success?style=flat-square)

</div>


</div>

---

## Overview

Your LinkedIn journey is more than a collection of numbers.

Every post you publish, every conversation you start, every person you reach and every milestone you achieve contributes to a story worth remembering.

**LinkedIn Wrapped** transforms your LinkedIn analytics export into a personalised year-in-review experience.

Upload your LinkedIn analytics workbook, explore your performance, customise your story and export your creation in formats designed for sharing.

Whether you are a student, content creator, working professional or an active member of the LinkedIn community, LinkedIn Wrapped gives you a creative way to look back at your year.

> Not another analytics dashboard. A story about your year.

## Live Experience

<div align="center">

### Create Your Own LinkedIn Wrapped

[![Create Your Wrapped](https://img.shields.io/badge/CREATE_YOUR_WRAPPED-Open_Application-9277FF?style=for-the-badge)](https://linkedin-wrapped-self.vercel.app)

**Live Application:**  
https://linkedin-wrapped-self.vercel.app

</div>

### How It Works

1. Upload your LinkedIn analytics `.xlsx` workbook.
2. Let the analytics engine process your data.
3. Explore your LinkedIn performance insights.
4. Personalise your Wrapped story.
5. Preview and customise individual story scenes.
6. Export your creation and share it with your network.

---

## Product Features

### 1. LinkedIn Analytics Processing

Transform your exported LinkedIn data into meaningful performance insights.

Key analytics include:

- Total impressions.
- Total engagements.
- Engagement rate.
- Follower growth.
- New followers.
- Daily performance trends.
- Peak engagement day.
- Top-performing posts by engagement.
- Top-performing posts by impressions.
- Audience and content demographics when available.
- Workbook worksheet and data inspection.

The analytics engine processes the uploaded workbook and converts supported data into structured insights for the storytelling experience.

### 2. Personalised Story Studio

A dedicated creative workspace that turns analytics into a visual story.

Features include:

- Personalised name and headline.
- Customisable metric selection.
- Configurable story sections.
- Interactive story previews.
- Multiple visual themes.
- Story scene customisation.
- Export-ready story composition.

### 3. Four Visual Themes

Choose a visual direction that matches your personality and storytelling preferences.

| Theme | Visual direction |
|---|---|
| Editorial | Layered and expressive visual storytelling |
| Midnight | Cinematic dark aesthetics |
| Minimal | Clean and sophisticated presentation |
| Electric | Bold and energetic visual design |

### 4. Multiple Export Formats

Your story should be easy to download, share and revisit.

| Export format | Description |
|---|---|
| PNG Carousel | Six-slide high-resolution image package |
| Cover PNG | Individual high-resolution cover image |
| Animated GIF | Animated storytelling experience |
| Video | MP4 / WebM export, depending on browser support |

Exports are generated from the selected story configuration.

### 5. Built for Sharing

LinkedIn Wrapped is designed around the idea of sharing personal achievements and experiences.

- Generate LinkedIn-ready captions.
- Copy captions directly from the studio.
- Open the LinkedIn post composer.
- Download and share generated stories.
- Permanent website branding on the story cover.

Every shared creation can help introduce more people to LinkedIn Wrapped.

---

## Product Architecture

LinkedIn Wrapped follows a separate frontend and backend architecture.

### Architecture Diagram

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
    J --> M["Download and Share"]
    K --> M
    L --> M
```

### Frontend Architecture

The frontend is responsible for the complete user-facing experience.

Core responsibilities:

- Application interface and navigation.
- Analytics workbook upload workflow.
- Analytics presentation and visualisation.
- Story configuration and customisation.
- Story scene generation and previews.
- Client-side rendering.
- Image, GIF and video exports.

### Backend Architecture

The backend provides the analytics processing functionality.

Core responsibilities:

- Excel workbook upload.
- Workbook parsing and normalisation.
- Worksheet processing.
- Analytics calculations.
- Structured JSON responses.
- API request handling and validation.

### Deployment Architecture

| Component | Platform |
|---|---|
| Frontend application | Vercel |
| Backend API | Render |
| Source code | GitHub |

---

## Technology Stack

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

## Project Structure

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

## Getting Started

Want to explore the project or run LinkedIn Wrapped locally?

Follow these instructions.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Amit-Mavinakatti/linkedin-wrapped.git

cd linkedin-wrapped
```

### 2. Install Dependencies

Install the dependencies for the root project, frontend and backend.

```bash
npm install

npm install --prefix client

npm install --prefix server
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
CLIENT_URL=http://localhost:5173
```

Create a `.env` file inside the `client` directory.

```env
VITE_API_URL=http://localhost:5000
```

For production deployments, configure the corresponding environment variables in your hosting platforms.

### 4. Start the Application

Run the frontend and backend using the development scripts configured in the root `package.json`, or start the services separately.

**Backend:**

```bash
cd server
npm run dev
```

**Frontend:**

Open another terminal:

```bash
cd client
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

The backend runs at:

```text
http://localhost:5000
```

### 5. Build the Frontend

From the project root:

```bash
npm run build --prefix client
```

### 6. Run Lint Checks

```bash
npm run lint --prefix client
```

---

## API Reference

The backend exposes API endpoints for application health monitoring and analytics processing.

### Health Check

```http
GET /api/health
```

Checks whether the backend API is running.

### Upload Analytics Workbook

```http
POST /api/upload
```

Uploads and processes a LinkedIn analytics Excel workbook.

**Request format:** `multipart/form-data`

| Field | Type | Description |
|---|---|---|
| `file` | `.xlsx` | LinkedIn analytics workbook |

**Upload constraints:**

- Excel `.xlsx` format.
- Maximum upload size: 25 MB.
- Workbook worksheet limit: 100.

Successful requests return structured analytics and workbook information.

---

## Data Handling and Privacy

LinkedIn analytics workbooks may contain personal and professional information. Data handling is an important consideration.

The current application implementation includes:

- Memory-based file upload processing.
- Workbook parsing and analytics processing.
- File type and upload size restrictions.
- Security headers through Helmet.
- Configured cross-origin request handling.

The backend does not currently configure a persistent database for uploaded workbooks.

**Important:** Uploaded workbooks are sent to the deployed backend for processing. Do not upload information you are not comfortable submitting to the service. Review the application's current data-handling implementation before using sensitive exports.

---

## Deployment

LinkedIn Wrapped uses separate deployment services for its frontend and backend.

### Frontend — Vercel

**Production URL:**

https://linkedin-wrapped-self.vercel.app

| Configuration | Value |
|---|---|
| Root directory | `client` |
| Framework | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variable | `VITE_API_URL` |

### Backend — Render

**Production API:**

https://linkedin-wrapped-api.onrender.com

| Configuration | Value |
|---|---|
| Root directory | `server` |
| Build command | `npm install` |
| Start command | `npm start` |
| Environment variable | `CLIENT_URL` |

The `CLIENT_URL` environment variable should contain the production frontend origin.

---

## Development Roadmap

LinkedIn Wrapped is an evolving project.

Potential areas for future development include:

- [ ] Expand analytics insights and storytelling.
- [ ] Improve the mobile creation experience.
- [ ] Introduce additional visual themes and creative layouts.
- [ ] Further optimise export performance and file sizes.
- [ ] Expand accessibility and usability.
- [ ] Add automated tests for analytics and export workflows.
- [ ] Improve developer documentation and onboarding.

---

## Creator and Ownership

<div align="center">

### Amit Mavinakatti

**Computer Science Student | Developer | Content Creator**

Building products that combine technology, creativity and meaningful user experiences.

<br/>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/amitmd8/)

[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github)](https://github.com/Amit-Mavinakatti)

[![Email](https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:amitmavinakatti1@gmail.com)

<br/>

**Project:** LinkedIn Wrapped

**Created and maintained by:** Amit Mavinakatti

**Contact:** amitmavinakatti1@gmail.com

</div>

---

## Copyright and Usage

Copyright © 2026 Amit Mavinakatti. All Rights Reserved.

LinkedIn Wrapped is an independently developed software project owned and maintained by Amit Mavinakatti.

Unless otherwise specified, the project's source code, original designs, branding and other original materials are protected by applicable copyright laws.

No license is currently granted for redistribution, modification or commercial use of this project. Please contact the project owner for permission regarding usage beyond applicable legal exceptions.

For permissions, collaborations, feedback or enquiries:

**Email:** [amitmavinakatti1@gmail.com](mailto:amitmavinakatti1@gmail.com)

**LinkedIn:** [linkedin.com/in/amitmd8](https://www.linkedin.com/in/amitmd8/)

---

<div align="center">

**Made to celebrate the stories behind the statistics.**

<br/>

[**Create Your LinkedIn Wrapped**](https://linkedin-wrapped-self.vercel.app)

<br/>

Copyright © 2026 Amit Mavinakatti. All Rights Reserved.

</div>
