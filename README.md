# RentifyAI — AI-Powered Rental Platform Frontend

A modern, production-ready React frontend for an AI-powered temporary resource rental platform.
Inspired by Airbnb + OLX, built with React, Tailwind CSS, React Router & Axios.

---

## 📁 Folder Structure

```
rentify/
├── public/
│   └── index.html              # HTML shell
├── src/
│   ├── components/
│   │   ├── index.jsx           # ItemCard, BookingCard, Loader, Skeleton, Modal, TrustRing
│   │   ├── Navbar.jsx          # Top navigation (public pages)
│   │   ├── Sidebar.jsx         # Dashboard sidebar
│   │   └── DashboardLayout.jsx # Authenticated layout wrapper
│   ├── context/
│   │   └── AppContext.jsx      # Dark mode + Auth context (useApp hook)
│   ├── data/
│   │   └── dummy.js            # Sample items, bookings, users, stats
│   ├── pages/
│   │   ├── Landing.jsx         # Home / landing page
│   │   ├── Auth.jsx            # Login + Signup pages
│   │   ├── Dashboard.jsx       # Dashboard overview
│   │   ├── Listings.jsx        # Item listing with search & filters
│   │   ├── ItemDetail.jsx      # Single item detail + booking modal
│   │   ├── AddItem.jsx         # Add / list a new item form
│   │   └── BookingsProfile.jsx # Bookings list + Profile edit page
│   ├── utils/
│   │   └── api.js              # Axios instance + all API service calls
│   ├── App.jsx                 # Root with React Router setup
│   ├── index.js                # ReactDOM entry point
│   └── index.css               # Tailwind + custom CSS (fonts, skeletons, etc.)
├── .env.example                # Environment variable template
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

---

## 🚀 How to Run in VS Code (Mac)

### Prerequisites
Make sure you have these installed. Open Terminal and run:

```bash
# Check Node.js (need v16+)
node -v

# Check npm
npm -v
```

If not installed, download Node from https://nodejs.org (LTS version).

---

### Step-by-Step Setup

**Step 1 — Open the project in VS Code**
```bash
# In Terminal, navigate to where you extracted the project:
cd path/to/rentify

# Open in VS Code
code .
```

**Step 2 — Open VS Code integrated terminal**
Press `` Ctrl + ` `` (backtick) or go to **Terminal → New Terminal**

**Step 3 — Install dependencies**
```bash
npm install
```
This installs React, Tailwind, Router, Axios, and all other packages.
Takes 1–2 minutes on first run.

**Step 4 — Set up environment (optional)**
```bash
cp .env.example .env
```
The app works fully with dummy data without a backend — no changes needed.

**Step 5 — Start the development server**
```bash
npm start
```

**Step 6 — Open in browser**
The app automatically opens at: **http://localhost:3000**

---

## 🎮 Demo Flow

1. Visit **http://localhost:3000** → Landing page
2. Click **"Try Demo Login"** → instantly logs you in with a sample user
3. Explore **Dashboard** → see stats, listings, bookings
4. Click **"Browse Items"** → filter by category, price, search
5. Click any item → see detail page with calendar + Book Now
6. Go to **"Add Item"** → fill the form to simulate listing
7. Check **"Bookings"** → view and cancel bookings
8. Visit **"Profile"** → edit your info, see Trust Score
9. Toggle **🌙/☀️** in navbar → dark/light mode

---

## 🔌 Connecting Your Backend

Every API call is pre-wired in `src/utils/api.js`. To connect your real backend:

1. Set your API URL in `.env`:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

2. In each page, find the commented-out production API call and uncomment it:
   ```js
   // ── Production call ──
   const { data } = await authAPI.login(form);
   localStorage.setItem('rentify_token', data.token);
   login(data.user);
   ```

3. Remove or comment out the dummy data `setTimeout` below it.

### Expected API Contract

| Endpoint              | Method | Description            |
|-----------------------|--------|------------------------|
| `/auth/login`         | POST   | `{email, password}`    |
| `/auth/signup`        | POST   | `{name, email, password, role}` |
| `/auth/me`            | GET    | Returns current user   |
| `/items`              | GET    | List items (with query params) |
| `/items/:id`          | GET    | Single item            |
| `/items`              | POST   | Create item (multipart) |
| `/bookings`           | GET    | User's bookings        |
| `/bookings`           | POST   | Create booking         |
| `/bookings/:id/cancel`| PATCH  | Cancel booking         |
| `/users/profile`      | GET/PUT| Get/update profile     |
| `/reviews/item/:id`   | GET    | Reviews for an item    |

---

## 🎨 Design System

| Token          | Value                          |
|----------------|--------------------------------|
| Primary color  | `#f97316` (brand-500)          |
| Display font   | Playfair Display (serif)       |
| Body font      | DM Sans (sans-serif)           |
| Border radius  | `rounded-2xl` / `rounded-3xl`  |
| Shadow         | `shadow-card` / `shadow-card-lg`|
| Dark mode      | `class` strategy (Tailwind)    |

---

## 🧩 Key Components

| Component     | File                    | Usage                          |
|---------------|-------------------------|--------------------------------|
| `<ItemCard>`  | `components/index.jsx`  | Grid card for listings         |
| `<BookingCard>` | `components/index.jsx` | Booking row with status badge  |
| `<Loader>`    | `components/index.jsx`  | Full-page spinner              |
| `<CardSkeleton>` | `components/index.jsx`| Shimmer placeholder for cards  |
| `<Modal>`     | `components/index.jsx`  | Accessible overlay dialog      |
| `<TrustRing>` | `components/index.jsx`  | SVG ring for trust score       |
| `<Navbar>`    | `components/Navbar.jsx` | Responsive top nav             |
| `<Sidebar>`   | `components/Sidebar.jsx`| Dashboard sidebar nav          |

---

## 📦 Production Build

```bash
npm run build
```
Outputs optimized files to `build/` folder.
Deploy to Vercel, Netlify, or any static host.

### Deploy to Vercel (free, 1 command):
```bash
npx vercel
```

---

## 🛠 Troubleshooting

| Problem | Fix |
|---------|-----|
| `npm install` fails | Delete `node_modules` & `package-lock.json`, run again |
| Port 3000 in use | Run `PORT=3001 npm start` |
| Fonts not loading | Check internet connection (Google Fonts CDN) |
| White screen | Open browser console, check for JS errors |
| Tailwind styles missing | Ensure `postcss.config.js` is present |
