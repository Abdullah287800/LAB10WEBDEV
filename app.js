const express = require('express');
const Books = require('./BooksSchema');

const app = express();

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/books', async (req, res) => {
  try {
    const books = await Books.find();
    res.send(books);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.get('/books/:id', async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book) {
      return res.status(404).send('Book not found');
    }
    res.send(book);
  } catch (error) {
    res.status(400).send('Invalid book ID');
  }
});

app.post('/books', async (req, res) => {
  if (!req.body || !req.body.title || !req.body.author) {
    return res.status(400).send('Title and author are required');
  }

  try {
    const newBook = await Books.create({
      title: req.body.title,
      author: req.body.author,
      year: req.body.year,
      available: true
    });

    res.status(201).send(newBook);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.delete('/books/:id', async (req, res) => {
  try {
    const deletedBook = await Books.findByIdAndDelete(req.params.id);
    if (!deletedBook) {
      return res.status(404).send('Book not found');
    }
    res.send('Book deleted');
  } catch (error) {
    res.status(400).send('Invalid book ID');
  }
});

module.exports = app;