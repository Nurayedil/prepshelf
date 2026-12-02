/*
Student Names: Tokan Kamila, Edilbek Nuray, Serikkyzy Akmarzhan
Student IDs: 240116009, 240116012, 240116043
Course: PED 379 - Web Programming
Assignment: midterm 2 project
*/
// ===== API: SEARCH BOOKS =====
// Open Library Search API — no API key needed
const API_URL = "https://openlibrary.org/search.json";
const COVER_URL = "https://covers.openlibrary.org/b/id/";

// find elements on the page by id / class
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchError = document.getElementById("search-error");
const resultsStatus = document.getElementById("results-status");
const booksContainer = document.getElementById("books");
const chips = document.querySelectorAll(".chip");

// shows a status message: loading / success / empty / error
function showStatus(message, type) {
  resultsStatus.textContent = message;
  resultsStatus.className = "results__status";
  if (type) {
    resultsStatus.classList.add("results__status--" + type);
  }
}

// sends a request to Open Library and handles all states
async function searchBooks(query) {
  booksContainer.innerHTML = "";                       // clear old cards
  showStatus("⏳ Searching books...", "loading");      // 1. LOADING

  try {
    const url = `${API_URL}?q=${encodeURIComponent(query)}&limit=12&fields=key,title,author_name,first_publish_year,cover_i`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Server error: " + response.status);
    }

    const data = await response.json();                // parse JSON

    if (data.docs.length === 0) {                      // 2. EMPTY
      showStatus(`😕 No books found for "${query}". Try another word.`, "empty");
      return;
    }

    showStatus(`✅ Found ${data.docs.length} books for "${query}"`, "success"); // 3. SUCCESS
    renderBooks(data.docs);
  } catch (error) {                                    // 4. ERROR
    showStatus("❌ Could not load books. Check your internet connection and try again.", "error");
  }
}
// adds all book cards to the page
function renderBooks(books) {
  books.forEach((book) => {
    booksContainer.appendChild(createBookCard(book));
  });
}

// creates one book card element
function createBookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";

  const img = document.createElement("img");
  img.className = "book-card__cover";
  img.src = book.cover_i
    ? `${COVER_URL}${book.cover_i}-M.jpg`
    : "assets/images/no-cover.png";
  img.alt = `Cover of the book "${book.title}"`;

  const title = document.createElement("h3");
  title.className = "book-card__title";
  title.textContent = book.title;

  const info = document.createElement("p");
  info.className = "book-card__info";
  const author = book.author_name ? book.author_name[0] : "Unknown author";
  const year = book.first_publish_year || "—";
  info.textContent = `${author} · ${year}`;

  const link = document.createElement("a");
  link.className = "btn btn--primary";
  link.href = `https://openlibrary.org${book.key}`;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Details";

  card.append(img, title, info, link);
  return card;
}
// search form: check input, then search
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();                 // stop page reload
  const query = searchInput.value.trim();

  if (query.length < 2) {
    searchError.textContent = "Please enter at least 2 characters.";
    return;
  }

  searchError.textContent = "";
  searchBooks(query);
});
// category buttons: click → search by data-query
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    searchInput.value = chip.textContent;
    searchError.textContent = "";
    searchBooks(chip.dataset.query);
  });
});