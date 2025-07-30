
const express = require('express');

const router = express.Router();

const Book = require('../models/book.model');

// Middleware to parse JSON bodies

const getBook = async (req, res, next) => {

    let book;

    const { id } = req.params;

    // Find the book by ID
    if(!id.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ message: 'Invalid book ID format' });
    }

    try {
        book = await Book.findById(id);
        if(!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
     }

    catch (error) {
        return res.status(500).json({ message: error.message });
    }


    res.book = book; // Store the book in the response object
    next(); // Call the next middleware or route handler    


}

// get all books

router.get('/', async (req, res) => {
    try {
        const books = await Book.find();

        console.log('GET ALL', books);


        if (books.length === 0) {
          return  res.status(204).json([]);
        }
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

// Make a new book

router.post('/', async (req, res) => {

    const { title, author, genere, publication_date } = req?.body

    if (!title || !author || !genere || !publication_date) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const book = new Book({

        title,
        author,
        genere,
        publication_date
    });

    try {
        const newBook = await book.save();

        console.log( newBook);

        res.status(201).json(newBook);
        
    } catch (error) {
        res.status(400).json({ message: error.message });
    }


 })

 // Get a book by ID

 router.get('/:id', getBook,  async(req, res) => {

    res.json(res.book); 

 })

 //put a book by ID

 router.put('/:id', getBook, async(req, res) => {

    try {
          
        const book = res.book;

        book.title = req.body.title || book.title;
        book.author = req.body.author || book.author;
        book.genere = req.body.genere || book.genere;
        book.publication_date = req.body.publication_date || book.publication_date;
        
        const updatedBook = await book.save();

        res.json(updatedBook)

    } catch (error) {
        
        res.status(400).json({

            message: error.message
        })
    }
 })




 router.patch('/:id', getBook, async(req, res) => {

    if(!req.body.title && !req.body.author && !req.body.genere && !req.body.publication_date) {
        return res.status(400).json({ message: 'algunos de estos campos deben ser enviados titulo autor, genero o fecha de publicacion' });
    }

    try {
          
        const book = res.book;

        book.title = req.body.title || book.title;
        book.author = req.body.author || book.author;
        book.genere = req.body.genere || book.genere;
        book.publication_date = req.body.publication_date || book.publication_date;
        
        const updatedBook = await book.save();

        res.json(updatedBook)

    } catch (error) {
        
        res.status(400).json({

            message: error.message
        })
    }
 })


  // Delete a book by ID

 router.delete('/:id', getBook,  async(req, res) => {


    try {
        const book = res.book;

        await book.deleteOne({

            _id: book._id

        });

        res.json({ message: `mi book ${book.title} was deleting ` });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

 })



 module.exports = router;