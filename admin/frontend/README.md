# Admin Frontend — `modified.js`

JavaScript file for the LMS admin dashboard. Handles UI interactions, book management, chart rendering, and backend API communication.

---

## Features

### Sidebar Navigation
- Switches visible `<main>` sections based on the active sidebar item using `data-target` attributes.
- Auto-hides on screens < 768px and responds to window resize.

### Charts (Chart.js)
- **Line chart** (`issuanceChart`) — displays monthly books issued trend.
- **Bar chart** (`issueBooksChart`) — displays monthly books issued count.

### Book Management
- **`Book` class** — represents a book with title, author, ID, genre, rack number, date of purchase, and availability.
- **`BookManager` class** — manages the book list with `addBook`, `deleteBook`, and `getBooks` methods.
- Books are fetched from `http://localhost:5000/books` (MySQL backend) and rendered as cards.
- Add book form submits a `POST` to the backend, then renders the new card.
- Delete removes the book from both the UI and the backend list.

### Book Search
- Filters books in real-time by title or ID as the user types in `.search-input`.
- Results are rendered in `.search-container`.

### Issue Book (Table CRUD)
- Manages an issuance table (`#issueTable`) for tracking books issued to students.
- Supports **add**, **edit**, and **delete** operations.
- Data is persisted in `localStorage` under the key `issueBookData`.

### PDF Export
- Clicking `#downloadBtn` exports `.main-content` as a PDF using the `html2pdf` library.

### Book Image API
- Fetches book data from RapidAPI (`freebooks-api2`) and displays a cover image matched by title.

---

## Dependencies

| Library     | Purpose                        |
|-------------|--------------------------------|
| Chart.js    | Rendering line and bar charts  |
| html2pdf.js | Exporting dashboard as PDF     |
| RapidAPI    | Fetching book cover images     |

---

## Backend

Expects a REST API running at `http://localhost:5000` with the following endpoints:

| Method | Endpoint  | Description       |
|--------|-----------|-------------------|
| GET    | `/books`  | Fetch all books   |
| POST   | `/books`  | Add a new book    |

---

## Known Issues

- `fetchBookImageByTitle()` is called with a DOM element instead of a string — should pass `bookTitl.textContent` or `bookTitl.value`.
- Duplicate `book-form` submit listener at the bottom of the file (dead code).
- Typo: `hearders` should be `headers`, and `'application.json'` should be `'application/json'`.
