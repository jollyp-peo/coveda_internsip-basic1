import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'

import bookRoutes from './routes/book.route.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', bookRoutes);

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/bookstore').then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('Error connecting to MongoDB', err);
});
app.listen(5000, () => {
    console.log('Server is running on port 5000');
});