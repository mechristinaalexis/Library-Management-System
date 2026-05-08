# Library Management System (LMS)

A web-based Library Management System with a public landing page and an admin dashboard for managing books, issuances, and member records. The backend is a Node.js/Express REST API connected to a MySQL database.

---

## Project Structure

```
lms-demo/
├── lms-landingpg/          # Public-facing landing page
│   ├── index.html
│   └── landing-pg.css
│
├── admin/
│   ├── frontend/           # Admin dashboard UI
│   │   ├── index3.html
│   │   ├── modified.js
│   │   ├── styles2.css
│   │   └── README.md       # Frontend-specific docs
│   │
│   └── backend/            # Node.js REST API
│       ├── index.js
│       └── package.json
│
├── trail/                  # Prototype / scratch files
│   ├── addbook.html
│   ├── addbook.css
│   └── search.html
│
├── sample/                 # Sample / reference files
│   ├── index.html
│   ├── index.js
│   └── style.css
│
├── img/                    # Shared image assets
└── styles22.css            # Global styles
```

---

## Pages

### Landing Page — `lms-landingpg/index.html`
The public entry point of the application. Displays a hero section describing the LMS with a "Get Started" call-to-action and an animated book illustration.

### Admin Dashboard — `admin/frontend/index3.html`
A sidebar-based single-page admin panel with the following sections:

| Section         | Description                                      |
|-----------------|--------------------------------------------------|
| Dashboard       | Overview charts (books issued — line & bar)      |
| Book Stock      | View, add, and delete books from inventory       |
| Search Book     | Real-time search by title or book ID             |
| Issue Book      | Table CRUD for tracking books issued to students |
| Member Records  | Member management section                        |

---

## Backend — `admin/backend/index.js`

A Node.js/Express server connected to a MySQL database (`library_system`).

### API Endpoints

| Method | Endpoint      | Description               |
|--------|---------------|---------------------------|
| GET    | `/books`      | Fetch all books            |
| POST   | `/books`      | Add a new book             |
| DELETE | `/books/:id`  | Delete a book by ID        |

### Database

- **Host:** `localhost`
- **Database:** `library_system`
- **Table:** `bookstock`

**`bookstock` columns:** `id`, `title`, `author`, `genre`, `rackNo`, `dateOfPurchase`, `isAvailable`

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | HTML, CSS, Vanilla JavaScript     |
| Charts    | Chart.js                          |
| PDF Export| html2pdf.js                       |
| Icons     | Boxicons, Font Awesome            |
| Fonts     | Google Fonts (Inter, Lexend, etc.)|
| Backend   | Node.js, Express                  |
| Database  | MySQL                             |
| API       | RapidAPI (freebooks-api2) — book cover images |

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- MySQL

### 1. Set up the database

```sql
CREATE DATABASE library_system;
USE library_system;

CREATE TABLE bookstock (
  id INT PRIMARY KEY,
  title VARCHAR(255),
  author VARCHAR(255),
  genre VARCHAR(100),
  rackNo VARCHAR(50),
  dateOfPurchase DATE,
  isAvailable BOOLEAN
);
```

### 2. Configure the backend

In `admin/backend/index.js`, update the database credentials if needed:

```js
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'library_system'
});
```

### 3. Start the backend server

```bash
cd admin/backend
npm install
npm start
```

The server runs on **http://localhost:5001**.

> **Note:** The frontend currently points to port `5000` in some places and `5001` in others — make sure both match your running server port.

### 4. Open the frontend

Open `lms-landingpg/index.html` or `admin/frontend/index3.html` directly in a browser, or serve with a local static server:

```bash
npx serve .
```

---

## Known Issues

- The frontend has inconsistent backend port references (`5000` vs `5001`).
- `fetchBookImageByTitle()` in `modified.js` receives a DOM element instead of a string.
- A duplicate `book-form` submit listener exists at the bottom of `modified.js` (dead code).
- Typo in `modified.js`: `hearders` → `headers`, `'application.json'` → `'application/json'`.
- The hardcoded MySQL password should be moved to an environment variable (`.env`) before production use.
