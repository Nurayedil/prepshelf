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