const mongoose = require('mongoose');

const booksSchema = new mongoose.Schema({
  title: String,
  author: String,
  year: Number,
  available: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Books', booksSchema);