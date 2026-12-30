
const {validationResult} = require('express-validator');
const rejectResponse = require('../../utils/response-service');
const Book = require('../../models/book/books');

const createBookController = async  (req, res) => {
    console.log("connected POST req", );
    console.log("request ", req.body);

    try{
        // const book = await Book.create(req.body);
        // res.status(201).json(book);

        //Validation
        // const results = validationResult(req);
        // console.log("validation results", results);

        const data = req.body;

        
        // validation
        if(!data.title || !data.author || !data.price || !data.genre || !data.publishedDate){
            return rejectResponse(res, "All fields are required", false, 400, null);
        }

        const record = await Book.create({title: data.title, author: data.author, price: data.price, genre: data.genre, publishedDate: data.publishedDate});
        res.status(201).json({message: "Book created successfully", status : true, data : record});
    }catch(err){
        res.status(500).json({message: "Server error", status : false, data : null});
        console.error("Error POST req", err);
    }};


    const retrieveBookController = async (req, res) => {
        try{
            console.log("Books Retrieve");
            const books = await Book.find();

            return res.status(200).json({message: "Books Retrieve", status: true, data: books});

        }catch(err){

            return res.status(500).json({message: "Server Error", status: false, data: null});
        }
    };

    const bookPriceController = async (req, res) => {
        try{
            let{id} = req.query


        }catch(err){
            return res.status(500).json({message: "Server Error", status : false, data: null});
        };
    };

    const removeBookController = async (req,res) => {
        try{
            // ID >> path param >> collect 
            let{id} = req.params //obj = {id:25}
            console.log("ID", id);

            //Record Database Remove
            // Delete >> Hard Delete/ Soft Delete 

            // DB >> Model 
            let bookItem = await Book.findById(id);
            
            if(!bookItem){
                return res.status(400).json({message: "Invalid ID / Record Already Deleted ", status: false, data:null});
            }

            let deleteBookItem = await Book.findById(id);
            return res.status(200).json({message: "Books Retrieve", status: true, data: deleteBookItem});

        }catch(err){
            return res.status(500).json({message: "Server Error", status: false, data: null});

        };
    };


    module.exports = { createBookController, retrieveBookController, bookPriceController, removeBookController };