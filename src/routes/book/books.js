const express = require('express');
const {query} = require('express-validator');
const {createBookController, retrieveBookController, bookPriceController, removeBookController} = require('../../controller/book/book');

//for routing purpose
const router = express.Router();

/* 
    REQUIREMENTS :
        Book Manager Create API
        Client Side  >> Titles, Author, Price, Genre, Published Date 
        Server Side >> DB >> Response >> JSON(SUCCESS/FAILURE) 
 */

//@api/books/ >> POST
router.post('/', query('title').notEmpty(), createBookController);

/* 
    REQUIREMENTS :
        Book Manager Retrieve API
        Client Side  >> Nothing
        Server Side >> DB >> Response >> JSON(SUCCESS/FAILURE) 
 */

//@api/books/ >> GET
router.get('/', retrieveBookController) ;

/* 
    REQUIREMENTS :
        Book Manager Update API
        Client Side  >> Nothing
        Server Side >> DB >> Response >> JSON(SUCCESS/FAILURE) 
 */

//@api/books/ >> PATCH
// path param >> /:id 
// Query parma >> ?id for multiple query &
router.patch('/', bookPriceController);


router.delete('/:id', removeBookController);



module.exports = router;