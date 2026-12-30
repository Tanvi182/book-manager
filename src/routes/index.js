const express = require('express');
const bookRoutes = require('./book/books');

const routes = express.Router();

// >> MiddleWare .use 
routes.use('/books', bookRoutes);

module.exports = routes;