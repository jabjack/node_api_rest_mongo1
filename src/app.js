
const express = require('express');

const mongoose = require('mongoose');

//importing the book routes

const bookRoutes = require('./routes/book.routes');

const bodyParser = require('body-parser');

const {config} = require('dotenv');



config()



const app = express();

// Middleware to parse JSON bodies

app.use(bodyParser.json());



// connecting to the database

mongoose.connect(process.env.MONGO_URL, { dbName: process.env.DB_NAME })

const db = mongoose.connection;

//add the routes with the mildware

app.use('/books', bookRoutes);

// connecting to the database

const PORT = process.env.PORT || 3000;



app.listen(PORT, () => {

    console.log(`Server is running on port ${PORT}`);

})