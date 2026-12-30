//DB Connection >> install mongoose

const mongoose = require('mongoose');

const demodb = () => {
    mongoose.connect('mongodb://127.0.0.1:27017/demodb')
  .then(() => {console.log('Connected!')})
  .catch((err) => console.error('Connection error:', err));
};

module.exports = demodb;