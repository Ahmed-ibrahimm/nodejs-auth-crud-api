const express = require('express');
const dotenv = require('dotenv').config({quiet: false});
const contactsRoute = require('./routes/contactRouter');
const userRoute = require('./routes/userRouter')
const errorHandler = require('./middlewares/errorHandler');
const connectDb = require('./config/dbConnection');

connectDb();
const app = express();

//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/api/contacts', contactsRoute);
app.use('/api/users', userRoute)
app.use(errorHandler);

const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});