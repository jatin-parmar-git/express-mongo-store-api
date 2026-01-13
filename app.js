require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./db/connect');
const errorHandlerMiddleware = require('./middleware/error-handler');
const notFoundMiddleware = require('./middleware/not-found');   
const productRoutes = require('./routes/products');

app.use(express.json());

// Sample route
app.get('/', (req, res) => {
    res.send('Welcome to the Express Mongo Store API');
});

app.use('/api/v1/products', productRoutes);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI);
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}...`);
        });
    } catch (error) {
        console.log(error);
    }
};

start();