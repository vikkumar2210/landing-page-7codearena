# 7CodeArena — MERN Stack Landing Page (Light & Dark Mode)

Full **MERN Stack** (MongoDB, Express.js, React.js, Node.js) implementation of the **7CODEARENA Private Limited** landing page matching both the **Light Mode** and **Dark Mode** designs.

## Folder Structure

```text
7codearena/
├── package.json              # Root convenience scripts
├── server/                   # Node.js + Express + MongoDB (Mongoose)
│   ├── server.js             # Entry point (auto-seeds MongoDB on connect)
│   ├── seed.js               # Manual seed script for the 6 arena features
│   ├── .env                  # Local environment config
│   ├── .env.example          # Template env file
│   ├── data/defaults.js      # Default ecosystem features
│   ├── middleware/auth.js    # JWT verification middleware
│   ├── models/
│   │   ├── User.js           # User schema (bcrypt + rating + premium)
│   │   ├── ArenaFeature.js   # 6 floating hero feature badges
│   │   └── Feedback.js       # Feedback form submissions
│   └── routes/
│       ├── auth.js           # /api/auth/register, /login, /me
│       └── arena.js          # /api/arena/features, /stats, /feedback
└── client/                   # React.js + Vite frontend
    ├── public/
    │   ├── hero-light.jpg    # Light-mode futuristic coding arena illustration
    │   └── hero-dark.jpg     # Dark-mode futuristic coding arena illustration
    └── src/
        ├── App.jsx           # Main layout, theme toggle & modal orchestration
        ├── api.js            # Fetch helper + fallback feature definitions
        ├── index.css         # Pixel-matched Light & Dark themes
        └── components/
            ├── BrandLogo.jsx     # Custom 7CA SVG emblem
            ├── Navbar.jsx        # Header with nav links, Log In, Premium, Theme toggle
            ├── FloatingBadge.jsx # Skewed glowing parallelogram feature cards
            └── Modals.jsx        # Auth, Feature Detail, Feedback, Premium, About
```

## Quick Start

1. **Install dependencies** (if not already installed):
   ```powershell
   npm.cmd --prefix server install
   npm.cmd --prefix client install
   ```

2. **Start MongoDB** (optional for preview — API auto-falls back to in-memory storage if local MongoDB isn't running, and automatically connects & seeds when MongoDB is up):
   - Local URI in `server/.env`: `mongodb://127.0.0.1:27017/7codearena`
   - Or paste your **MongoDB Atlas** connection string into `server/.env`.

3. **Run the Backend API** (`http://localhost:5000`):
   ```powershell
   npm.cmd --prefix server run dev
   ```

4. **Run the React Frontend** (`http://localhost:5173`):
   ```powershell
   npm.cmd --prefix client run dev
   ```

5. **Seed database manually (optional)**:
   ```powershell
   npm.cmd --prefix server run seed
   ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Server & MongoDB connection status |
| `GET` | `/api/arena/features` | Returns the 6 floating hero feature badges |
| `GET` | `/api/arena/stats` | Returns platform stats |
| `POST` | `/api/auth/register` | Create user account (bcrypt hashed, returns JWT) |
| `POST` | `/api/auth/login` | Log in and receive JWT |
| `GET` | `/api/auth/me` | Get authenticated user profile (Bearer token) |
| `POST` | `/api/feedback` | Save user feedback to MongoDB |
| `GET` | `/api/feedback` | Retrieve latest feedback entries |
