const express = require("express");
const app = express();
const PORT = 3000;

// Built-in middleware to parse incoming JSON payloads
app.use(express.json());

// In-memory data store
let books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin" },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" }
];
let nextId = 3;

// 1. READ ALL: GET /books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// 2. CREATE: POST /books
app.post("/books", (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: "Both 'title' and 'author' are required." });
  }

  const newBook = {
    id: nextId++,
    title: title.trim(),
    author: author.trim()
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// 3. UPDATE: PUT /books/:id
app.put("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return res.status(404).json({ error: `Book with ID ${bookId} not found.` });
  }

  const { title, author } = req.body;
  if (!title && !author) {
    return res.status(400).json({ error: "Provide 'title' or 'author' to update." });
  }

  if (title) book.title = title.trim();
  if (author) book.author = author.trim();

  res.status(200).json(book);
});

// 4. DELETE: DELETE /books/:id
app.delete("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const index = books.findIndex((b) => b.id === bookId);

  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${bookId} not found.` });
  }

  const deletedBook = books.splice(index, 1)[0];
  res.status(200).json({ message: "Book deleted successfully.", book: deletedBook });
});

// Global error-handling middleware (catches malformed JSON, etc.)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong on the server." });
});
app.get("/", (req, res) => {
  res.send("Books API is running. Visit /books to view all books.");
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});