// Server http 
// Express 

const express = require('express');
const bodyParser = require('body-parser');
const routes = require('./routes/index');
const db = require('./config/db');
// const demodb = require('../config/demo-db');
const app = express();


//DB Connection
// demodb();
db();


// JSON 
app.use(express.json());
//BODY
app.use(bodyParser.urlencoded());


// @api/index also known as MiddleWare 
app.use('/api', routes);


//demo/health routing
app.get('/health', (req, res) => {
    res.status(200).send('Server is working on.. run for book management api');
});



/*
Example of routing
    let users = [
        {"name" : "Tanvi"},
        {"name" : "John"}

    ];

Route Handling
    app.get('/', (req, res) => {
        res.status(200).send('Hello World!');
        res.end();
    });

    app.get('/about', (req, res) => {
        res.status(200).send('About Page');
        res.end();
    });

    app.get('/users', (req, res) => {
        res.status(200).json(users);
    });
*/

module.exports = app;