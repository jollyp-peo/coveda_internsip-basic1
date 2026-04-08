import express from "express";
import {createBook, getBooks, getBook, updateBook, deleteBook} from "../controllers/books.controller.js";

const router = express.Router();

router.post('/create', createBook);
router.get('/all-books', getBooks);
router.get('/book/:id', getBook);
router.put('/book/:id', updateBook);
router.delete('/delete/:id', deleteBook);

export default router;