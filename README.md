# Shahnawaz — Full-Stack Developer Portfolio

A full-stack personal software engineering portfolio with a **Next.js + Tailwind CSS** frontend, an **Express.js + MongoDB** REST API backend, and a dedicated **Admin Panel** (`/admin`) for managing portfolio content and viewing visitor contact form submissions.

---

## Tech Stack

### Frontend (`frontend/`)
- **Framework**: Next.js 16 (App Router, Turbopack)
- **UI & Styling**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Design**: Editorial light theme (`#E4E7EC` canvas, `#FFFFFF` cards, `#101828` typography, `#356DF3` accent)

### Backend (`backend/`)
- **Runtime & Framework**: Node.js, Express.js
- **Database & ODM**: MongoDB, Mongoose
- **Authentication & Security**: JWT (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`

---

## Features

### Public Portfolio (`/`)
- **Hero & Navigation**: Responsive sticky navbar (`Navbar.tsx`) and editorial hero section (`Hero.tsx`).
- **About Me**: Dynamic narrative paragraphs and a 2×4 summary specification table managed from the Admin Panel, with automatic fallback to default content if left empty.
- **Skills**: Dynamic skill cards with automatic official tech logo resolution, level badges, and interactive level filtering (`All`, `Basic`, `Intermediate`, `Advance`).
- **Projects**: Dynamic project showcase with uploaded cover images, category filter tabs (`All`, `Internship`, `College`, `Freelance`, plus custom categories), expandable **Problem Solved** & **Applied Technologies**, and direct **Live** & **GitHub** links.
- **Experience**: Dynamic vertical timeline sorted newest-first, displaying role, organization, period, responsibilities, and technologies.
- **Academics**: Dynamic 2-column education grid displaying degree, institution, timeline, description, and relevant coursework tags (newest-first).
- **Contact**: Quick links (GitHub, LinkedIn, WhatsApp) and an interactive **Send a Direct Message** modal form that saves submissions directly to MongoDB.

### Admin Panel (`/admin`)
- **JWT Authentication**: Protected login gate backed by `POST /api/auth/login`.
- **Dashboard Overview**: Live counts and quick-edit summaries for Projects, Experience, Academics, and Skills.
- **About Editor**: Edit About Me paragraphs and add/edit/remove summary table cells.
- **Projects Manager**: Add/edit/delete projects with image file upload, searchable & creatable category dropdown, live card preview, and **Eye** preview modal.
- **Experience Manager**: Add/edit/delete experience entries with live card preview and **Eye** preview modal.
- **Academics Manager**: Add/edit/delete education records (Title, Institute, Timeline, Description, Relevance) with live card preview and **Eye** preview modal.
- **Skills Manager**: Add/edit/delete skills (Logo name, Skill name, Level) with live icon preview and **Eye** preview modal.
- **Messages Inbox**: View visitor contact form submissions with **Unread / Read** tracking, full message modal, and delete action.

---

## Project Structure

```text
Portfolio-Nex-Made/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── middleware/
│   │   └── auth.js               # JWT auth middleware
│   ├── models/
│   │   ├── About.js
│   │   ├── Academic.js
│   │   ├── Admin.js
│   │   ├── Experience.js
│   │   ├── Message.js
│   │   ├── Project.js
│   │   └── Skill.js
│   ├── routes/
│   │   ├── aboutRoutes.js
│   │   ├── academicRoutes.js
│   │   ├── authRoutes.js
│   │   ├── experienceRoutes.js
│   │   ├── messageRoutes.js
│   │   ├── projectRoutes.js
│   │   └── skillRoutes.js
│   ├── scripts/
│   │   └── seed.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    ├── src/
    │   ├── app/
    │   │   ├── admin/
    │   │   │   └── page.tsx      # Admin Panel (/admin)
    │   │   ├── globals.css
    │   │   ├── layout.tsx
    │   │   └── page.tsx          # Public Portfolio (/)
    │   ├── components/
    │   │   ├── About.tsx
    │   │   ├── Academics.tsx
    │   │   ├── Contact.tsx
    │   │   ├── Experience.tsx
    │   │   ├── Footer.tsx
    │   │   ├── Hero.tsx
    │   │   ├── Navbar.tsx
    │   │   ├── Projects.tsx
    │   │   ├── Skills.tsx
    │   │   └── SocialIcons.tsx
    │   └── data/
    │       └── portfolioData.ts
    ├── .gitignore
    ├── next.config.ts
    ├── package.json
    └── tsconfig.json
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** (local instance or MongoDB Atlas URI)

### 1. Backend Setup (`backend/`)

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (you can copy `backend/.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/portfolio
JWT_SECRET=your_jwt_secret_key
ADMIN_EMAIL=admin@shahnawaz.dev
ADMIN_PASSWORD=your_secure_password
CORS_ORIGIN=http://localhost:3000
```

Start the Express server:

```bash
npm run dev
```

The API will run at `http://localhost:5000`.

### 2. Frontend Setup (`frontend/`)

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

*(Optional)* If your backend runs on a different URL, set `NEXT_PUBLIC_API_URL` in `frontend/.env.local` (defaults to `http://localhost:5000/api`).

- **Public Portfolio**: `http://localhost:3000`
- **Admin Panel**: `http://localhost:3000/admin`

---

## API Endpoints

| Resource | Endpoint | Methods | Access |
| :--- | :--- | :--- | :--- |
| Health | `/api/health` | `GET` | Public |
| Auth | `/api/auth/login`, `/api/auth/verify` | `POST`, `GET` | Public / Admin |
| About | `/api/about` | `GET` / `PUT` | Public / Admin |
| Projects | `/api/projects`, `/api/projects/:id` | `GET` / `POST`, `PUT`, `DELETE` | Public / Admin |
| Experience | `/api/experience`, `/api/experience/:id` | `GET` / `POST`, `PUT`, `DELETE` | Public / Admin |
| Academics | `/api/academics`, `/api/academics/:id` | `GET` / `POST`, `PUT`, `DELETE` | Public / Admin |
| Skills | `/api/skills`, `/api/skills/:id` | `GET` / `POST`, `PUT`, `DELETE` | Public / Admin |
| Messages | `/api/messages`, `/api/messages/:id`, `/api/messages/:id/read` | `POST` / `GET`, `PATCH`, `DELETE` | Public / Admin |

