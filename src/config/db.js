

const mongoose = require('mongoose');

const db = () => {
    mongoose.connect('mongodb://localhost:27017/book-manager')
  .then(() => {console.log('Connected to book-manager database!')})
  .catch((err) => console.error('Connection error:', err));
}

module.exports = db;